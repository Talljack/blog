import type { Metadata } from 'next'
import SnapPasteSuccessClient from './SnapPasteSuccessClient'

export const metadata: Metadata = {
  title: 'SnapPaste Pro — 购买成功',
  robots: { index: false, follow: false },
}

export default function SnapPasteSuccessPage() {
  return <SnapPasteSuccessClient />
}
