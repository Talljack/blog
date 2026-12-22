export interface PostCommentItem {
  id: string
  author: string
  content: string
  createdAt: string
}

export interface CombinedPostStats {
  slug: string
  views: number
  likes: number
  comments: PostCommentItem[]
}

const inflight = new Map<string, Promise<CombinedPostStats | null>>()

/**
 * Deduplicate concurrent requests for the same slug on an article page so
 * LikeButton and Comments share a single GET /api/stats?slug=... round-trip.
 */
export function fetchPostStats(
  slug: string
): Promise<CombinedPostStats | null> {
  const existing = inflight.get(slug)
  if (existing) return existing

  const promise = fetch(`/api/stats?slug=${encodeURIComponent(slug)}`)
    .then(res => (res.ok ? res.json() : null))
    .then(json => (json?.success && json?.data ? json.data : null))
    .catch(() => null)
    .finally(() => {
      // Clear shortly after resolution so later navigations get fresh data
      window.setTimeout(() => inflight.delete(slug), 1500)
    })

  inflight.set(slug, promise)
  return promise
}
