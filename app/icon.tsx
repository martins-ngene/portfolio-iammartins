import { ImageResponse } from 'next/og'
import { ACCENT } from '@/lib/brand'

export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: ACCENT, borderRadius: 14 }}>
        <svg width="44" height="44" viewBox="0 0 64 64">
          <path d="M15 46V20l13 14 13-14v26" fill="none" stroke="#000" strokeWidth="6" strokeLinejoin="round" strokeLinecap="square" />
          <rect x="44" y="40" width="8" height="6" fill="#000" />
        </svg>
      </div>
    ),
    size,
  )
}
