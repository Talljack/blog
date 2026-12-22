---
title: '从零到 AI Agent（03）：4.59 GB 显存、70 MB 补丁，我把 1.5B 小模型的 JSON 合规率从 0% 训到 100%'
description: '用 Colab 免费 T4（4.59 GB 峰值显存）和 200 条合成消费小票，花 238.3 秒给 Qwen2.5-1.5B-Instruct 打上一块 70.49 MB 的 QLoRA 补丁。摊开评测口径水分、Constrained Decoding 对比、Prompt Masking（-100）暗坑，以及 100% 背后藏着的隐患。'
date: '2026-12-17'
category: 'AI 实践'
series: '从零到 AI Agent'
seriesOrder: 3
tags: ['AI', 'QLoRA', 'LoRA', '微调', 'Qwen', '从零到 AI Agent']
featured: false
author: 'Talljack'
newsletter: false
---

前两篇（[EP01](/blog/from-zero-to-ai-agent-01-minigpt) 和 [EP02](/blog/from-zero-to-ai-agent-02-training-failure)），我在 Colab 免费 T4 上从零搓了一个 183 万参数的玩具 MiniGPT，又故意把学习率拉爆、把语料砍掉 97%，亲眼看懂了 Loss 曲线怎么说话。

但玩具毕竟只是玩具。回到真实的独立开发场景——我正在做的 iOS 记账应用「拾票 Pino」，有一个很具体的需求：**把一张消费小票或支付截图 OCR 出来的原始文本，稳定解析成严格符合 Schema 的 JSON**。

云端大模型 API 当然能做，但账本场景对隐私敏感，高频记账的延迟和调用成本也要控。于是我想实测另一条路：拿一个 15 亿参数（1.5B）的小模型 `Qwen/Qwen2.5-1.5B-Instruct`，在 Colab 免费 T4（15 GB 显存）上用 QLoRA 微调，把它驯化成一台「只吐干净 JSON 的专用票据解析引擎」。

先报实测账单：峰值显存 **4.59 GB**，只动了 **1.18%** 的参数，训练耗时 **238.3 秒**（不到 4 分钟），存下来的补丁文件 **70.49 MB**。在同一批 20 条测试小票上，严格 `json.loads()` 合规率从 **0.0%** 涨到了 **100.0%**。

不过在展开之前，我先把这个「0% → 100%」里两个必须坦白的前提摊开——一个是评测口径，一个是数据集本身。

---

## 一、数据长什么样？以及为什么微调前是 0%

为了先把微调链路跑通，我写脚本（固定随机种子 42）合成了 **240 条中文消费票据**（200 条训练 / 20 条验证 / 20 条测试），覆盖 9 个记账分类和 4 种常见版式（微信/支付宝/Apple Pay 通知、POS 小票、电子小票、退款通知）。

一条完整的训练样本（`train.jsonl`）长这样：

```json
// user（输入的小票原文）
"深圳市南山区人民医院\n机号:POS06  收银员:003\n  * 普通门诊挂号费  x1\n------------------------\n实收RMB: 92.27\n付款: 银行卡\n时间: 2026/09/15 22:32:08\n请妥善保管小票 发票请扫码"

// assistant（期望输出的严格 JSON）
{"merchant": "深圳市南山区人民医院", "amount": 92.27, "currency": "CNY", "category": "医疗", "payment_method": "银行卡", "date": "2026-09-15", "items": ["普通门诊挂号费"], "is_refund": false}
```

这里我先坦白一个数据边界：这 240 条是用固定 70 多个商户词表和 4 套模板随机组合金额、日期后切分的，**训练集和测试集之间存在商户名和模板重叠**。所以这一篇验证的是「QLoRA 工程链路 + 格式与语义驯化」，远不等于真实野生票据能拿满分（真正按商户/版式隔离的野生脏票据压力测试，我放在了 EP04）。

回到微调前的基线测试。我给 `Qwen2.5-1.5B-Instruct` 写了明确的 System Prompt（原样摘自脚本）：

> 你是专业消费票据解析引擎。根据输入的票据/账单原始文本，提取结构化消费信息。**严格只输出合法 JSON 对象，禁止任何解释、前后缀或 Markdown 代码块。** 字段固定为：merchant、amount（实付金额）、currency（固定 CNY）、category（9 个枚举之一）、payment_method（微信支付/支付宝/银行卡/现金/Apple Pay/null）、date（YYYY-MM-DD 或 null）、items（字符串数组）、is_refund（布尔值）。

直接用贪心解码（`do_sample=False`）跑 20 条测试小票，拿 `json.loads()` 严格校验，结果如下：

```text
[BEFORE] Strict JSON: 0.0% | Amount: 0.0% | Category: 0.0% | All-Fields Exact: 0.0%
```

说句公道话，**这个 0.0% 有评测口径的水分**：脚本里只要原始输出没直接通过 `json.loads()`，后面的金额、分类和全字段准确率就全部记 0；而我当时没有单独跑一份「正则剥掉 Markdown 围栏后的 Relaxed JSON」统计。日志抽样打印出来的 3 条样本全部包了 ` ```json ... ``` ` 代码块——哪怕 System Prompt 明令禁止，1.5B 底座在通用对话阶段养成的「给人类看漂亮排版」惯性依然压过了我的指令。

但如果你顺着原始输出往下看，会发现**就算写了正则剥掉反引号，底座模型依然在 3 类更深层的毛病上反复翻车**：

![微调前后的 4 类真实病灶对照](/images/from-zero-to-ai-agent-03-qlora-json/03-before-after-4-bugs.webp)
_图 1：同一批测试票据的原始输出对比——正则只能剥掉 ① 号围栏，②③④ 号结构变异、类型污染和幻觉脑补才是真正的麻烦。_

1. **字段结构自作聪明变异**：深圳市南山区人民医院的退款单，Schema 要求 `items` 是字符串数组 `["普通门诊挂号费"]`，底座自己套成了对象数组 `[{"name": "普通门诊挂号费"}]`。放到 Swift `Codable` 或强类型解析里直接崩溃。
2. **字符串 `"null"` 污染 + 分类漂移**：万达影城 IMAX 电影票退款单，原文没写支付方式，底座吐出带引号的字符串 `"payment_method": "null"`（非空字符串），还顺手把电影票扔进了 `"其他"` 而不是 `"娱乐"`。
3. **凭空脑补缺失字段（幻觉）**：海底捞火锅的电子小票根本没写支付方式，底座凭统计惯性硬塞了一个 `"payment_method": "银行卡"`。这种脏数据入账后，用户事后根本查不出来。

顺便提一个绕不开的工程对比：**如果你只关心格式合规，工业界对本地小模型的第一选择其实不是微调，而是 Constrained Decoding（语法受限解码，比如 llama.cpp 的 GBNF、Outlines 或 MLX 的 JSON Schema 约束）+ 1–2 个 Few-shot 示例**。语法约束能以零训练成本拦住病灶 ①（反引号）、病灶 ②（`items` 结构）和病灶 ③ 的一半（`"null"` 与非法枚举）。

QLoRA 真正不可替代的价值在另外两件事上：**语义纠偏**（教会模型「原文没写就老实填 `null`，别瞎编银行卡」，以及对齐你自己的私有分类口径），还有**把冗长的 System Prompt 和 Few-shot 示例压缩进权重**，省下端侧每次推理的 prefill 延迟。

---

## 二、LoRA 与 QLoRA：为什么 4.59 GB 显存就能微调 15 亿参数？

如果按传统全量微调（Full Fine-Tuning）算账，`Qwen2.5-1.5B` 光是 FP16 权重就要 ~3 GB，加上同等规模的梯度、FP32 主权重备份和 AdamW 优化器状态，显存轻松飙到 **18–24 GB**，免费 T4（15 GB）直接显存溢出（OOM）。

QLoRA 的解法很像修一本已经印好的厚重《百科全书》：

![LoRA 微调原理：冻住原模型，只改极薄外挂补丁](/images/from-zero-to-ai-agent-03-qlora-json/01-lora-analogy.webp)
_图 2：LoRA 核心机制——原模型权重 W 冻住不动，只在旁边贴一块极薄的低秩矩阵补丁 B·A，前向推理时把两者结果相加。_

不用把整本 15.6 亿参数的原书推倒重印，而是拆成两步：

1. **先把原书冻住压薄（Q = Quantization）**：用 `4-bit NF4`（针对神经网络正态分布权重设计的 4 比特格式）加双重量化（Double Quant），把原本 `3.09 GB` 的底座压到 **1.07 GB** 塞进显存；计算时按层临时反量化回 FP16，算完就扔。
2. **只在旁边贴极薄的「修正贴纸」（LoRA = Low-Rank Adaptation）**：给模型里 7 个线性投影层（注意力层的 `q/k/v/o_proj` + 前馈层的 `gate/up/down_proj`）各挂一对瘦长矩阵 `A` 和 `B`。

把实测显存账本拉出来看，4 道工程杠杆叠在一起的效果很直观：

![4.59 GB 显存账本：免费 T4 是怎么塞下 15 亿参数微调的](/images/from-zero-to-ai-agent-03-qlora-json/02-vram-budget-qlora.webp)
_图 3：实测显存与体积对比——4-bit NF4 底座仅占 1.07 GB，训练峰值 4.59 GB，最终导出的 LoRA 补丁为 70.49 MB。_

除了 4-bit NF4 和 LoRA（可训练参数仅 `18,464,768 / 1,562,179,072 = 1.18%`），另外两道省显存的开关也很关键：

- **`paged_adamw_8bit`**：把 AdamW 优化器状态压成 8-bit，遇到显存尖峰时自动分页暂存到主机内存。
- **`gradient_checkpointing=True`**：前向传播时不留着每层的中间激活值，反向传播需要时临时重算，用少量计算时间换一大截显存。

整套配置核心就十几行代码：

```python
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.float16,   # T4 不支持 BF16，必须用 FP16
    bnb_4bit_use_double_quant=True,
)

lora_config = LoraConfig(
    r=16, lora_alpha=32, lora_dropout=0.05,
    bias="none", task_type="CAUSAL_LM",
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj", "gate_proj", "up_proj", "down_proj"],
)
```

如果你打算在自己业务里照抄，记住 4 个实用口径就够了：

- **不用死背 7 个层名**：在 `peft` 里直接写 `target_modules="all-linear"` 就能自动覆盖所有线性层（顺带一提，连前馈层 `gate/up/down_proj` 一起挂比只挂注意力层效果更稳）。
- **`r` 和 `lora_alpha` 怎么选**：`r` 可以理解成贴纸厚度，窄任务通常 `8` 或 `16` 够用，`lora_alpha` 习惯设成 `2 * r`（这里就是 `16` 配 `32`）。
- **T4 必须用 FP16**：Colab 免费 T4 是 Turing 架构，不支持原生 `bf16`，直接抄 A100 教程的 `bf16=True` 会报错。
- **显存与体积口径**：日志里的 `4.59 GB` 是 PyTorch 分配峰值（`nvidia-smi` 加上 CUDA 上下文会多出 0.5–1 GB），而且受益于这批小票只有 ~250 token；如果换成 2048 token 的长文档，显存会明显上涨。另外 `70.49 MB` 是默认 FP32 保存的大小，转成 FP16 只有约 **35 MB**。

---

## 三、一个很容易漏掉的细节：只给答案打分（`-100`）

配好模型之后，真正决定微调干不干净的一个关键细节，是**训练时的 Loss 到底算在哪些 Token 上**。

每条微调样本通过 `tokenizer.apply_chat_template(...)` 拼成对话文本后，前面一大截都是 System Prompt 和小票原文（`prompt_str`，停在 `assistant` 起始标记之后），最后几十个 Token 才是我们要的标准 JSON 和 EOS 结束符（合起来是 `full_str`）。如果整段一起算自回归 Loss，模型会把大部分力气花在「背诵提示词和小票原文」上，JSON 输出反而被稀释了。

标准做法叫 **Prompt Masking**：把所有输入部分的标签全填成 `-100`。PyTorch 的交叉熵损失默认 `ignore_index = -100`，遇到 `-100` 直接跳过，只对后面的 JSON 答案区算误差、传梯度。

核心逻辑就 4 行：

```python
prompt_ids = tok(prompt_str, add_special_tokens=False)["input_ids"]
full_ids = tok(full_str, add_special_tokens=False, truncation=True, max_length=512)["input_ids"]
# 题目区全标 -100（不计入 Loss），只给答案区的 JSON Token 算梯度
labels = [-100] * min(len(prompt_ids), len(full_ids)) + full_ids[len(prompt_ids):]
```

就像做阅读理解练习册，老师只批改你写在答题区的那几行，不让你把整篇阅读材料原封不动抄一遍还背下来。

不过手写这 4 行是为了看透底层机制，**真上生产项目有两个坑必须防**：

1. **超长输入触发 `NaN` Loss**：如果真实小票 OCR 极长导致 `len(prompt_ids) >= max_length (512)`，截断后的 `labels` 会全变成 `-100`，有效 token 为 0 时交叉熵会直接算出 `NaN` 炸掉训练——生产代码必须过滤超长样本或拉高 `max_length`。
2. **分词边界与现成工具**：分别 tokenize 再按长度切片在某些模板下可能遇到 BPE 边界合并错位，实际工程建议加前缀对齐断言，或者直接用 `trl` 框架的 `SFTTrainer(completion_only_loss=True)` 省心。

---

## 四、238.3 秒跑完 39 步：满分背后的警觉信号

用 `lr=2e-4`、`cosine` 衰减、有效 batch size 16（`batch_size=4 × grad_accum=4`）在 200 条训练样本上跑满 3 个 Epoch，一共只花了 **39 步、238.3 秒**，峰值显存稳在 **4.59 GB**。

跑完后，我拿同一个 `evaluate_model` 函数重测这 20 条测试小票：

```text
[BEFORE] Strict JSON:   0.0% | Amount:   0.0% | Category:   0.0% | All-Fields Exact:   0.0%
[AFTER]  Strict JSON: 100.0% | Amount: 100.0% | Category: 100.0% | All-Fields Exact: 100.0%
[save]   adapter_model.safetensors (70.49 MB)
```

4 类毛病全部消失：不再套 Markdown 围栏，南山区人民医院的 `items` 回到 `["普通门诊挂号费"]`，万达影城归回 `"娱乐"` 且 `payment_method` 是合法的 `null`，海底捞也不再瞎编 `"银行卡"`。

顺带交代一句这 70.49 MB 补丁后续怎么用：推理验证时用 `PeftModel.from_pretrained(base_model, adapter_dir)` 挂上就能跑；真正部署到本地时，通常会先把 LoRA 用 `merge_and_unload()` 合并回 FP16 底座，再重新量化成 GGUF（给 Ollama / llama.cpp）或 MLX 格式。但要注意，**从 NF4 训练补丁合并再二次量化，以及 1.5B 模型在 iOS 设备上的常驻内存上限，都是部署阶段真正的硬仗**。

更重要的是，盯着下面这张 39 步实测 Loss 曲线看，其实已经埋着一个让人皱眉的信号：

![Prompt Masking 原理与 39 步真实 Loss 曲线](/images/from-zero-to-ai-agent-03-qlora-json/04-prompt-masking-and-loss.webp)
_图 4：左为 Prompt Masking（-100）示意，右为 3 Epochs / 39 Steps 实测 Train 与 Val Loss 曲线。_

- **Step 10**：`Train Loss = 0.0076`，`Val Loss = 0.0045`
- **Step 20**：`Train Loss = 0.0006`，`Val Loss` 反而轻微抬升到 **`0.0098`**
- **Step 30 → 39**：`Train Loss` 几乎贴地变成 **`0.0001`**，`Val Loss` 停在 **`0.0071`**

回想 [EP02](/blog/from-zero-to-ai-agent-02-training-failure) 聊过的过拟合信号：加上我们开头坦白的「70 个商户 + 4 套模板在训练/测试集里重叠」，`Train Loss` 跌到 `0.0001` 基本说明模型已经把这套合成模板背熟了。

这次实验真正帮我落地的判断只有两条：

1. **想压住小模型的格式，先上 Constrained Decoding（受限解码）+ Few-shot**；只有当你还要治「凭空脑补字段」「私有分类口径」或者「省掉长 System Prompt 的推理延迟」时，才值得动 QLoRA。
2. **微调链路跑通、同模板拿到 100%，只是拿到了入场券**。真正决定它能不能进 App 的，是拿一批没见过的「野生脏票据」（OCR 乱码、拼单、外币、折上折）去砸它。

下一篇 **EP04**，我们就直接拿一批野生脏票据拷打这个 100 分模型——看看它是怎么翻车的、第二轮补数据时踩到的「跷跷板回归」长什么样，以及最后怎么合并导出成 GGUF 跑在本地 Ollama 上。
