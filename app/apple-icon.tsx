import { ImageResponse } from 'next/og'
import { ACCENT } from '@/lib/brand'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: ACCENT }}>
        <svg width="120" height="120" viewBox="0 0 64 64">
          <path d="M15 46V20l13 14 13-14v26" fill="none" stroke="#000" strokeWidth="6" strokeLinejoin="round" strokeLinecap="square" />
          <rect x="44" y="40" width="8" height="6" fill="#000" />
        </svg>
      </div>
    ),
    size,
  )
}
