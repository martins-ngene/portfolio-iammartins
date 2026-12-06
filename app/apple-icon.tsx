import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f2a44' }}>
        <svg width="120" height="120" viewBox="0 0 64 64">
          <path d="M18 44V22l14 14 14-14v22" fill="none" stroke="#e6edf5" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="46" cy="22" r="4.5" fill="#f5c04a" />
        </svg>
      </div>
    ),
    size,
  )
}
