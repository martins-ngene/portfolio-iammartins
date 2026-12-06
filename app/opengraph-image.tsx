import { ImageResponse } from 'next/og'
import { site } from '@/lib/content'
import { ACCENT } from '@/lib/brand'

export const alt = `${site.name}, ${site.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const nodes: [number, number][] = [
  [760, 120], [900, 90], [1030, 170], [960, 300], [1110, 290], [1060, 430], [880, 440], [1130, 540],
]
const links: [number, number][] = [[0, 1], [1, 2], [2, 3], [2, 4], [3, 6], [3, 5], [4, 5], [5, 7], [6, 5]]

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: '#ffffff',
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          color: '#0a0a0a',
          fontFamily: 'sans-serif',
        }}
      >
        <svg width="1200" height="630" style={{ position: 'absolute', inset: 0 }}>
          {links.map(([a, b], i) => (
            <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#0a0a0a" strokeOpacity="0.5" strokeDasharray="4 6" />
          ))}
          {nodes.map(([x, y], i) => (
            <rect key={i} x={x - 10} y={y - 10} width="20" height="20" fill={ACCENT} stroke="#0a0a0a" />
          ))}
          <circle cx="965" cy="130" r="6" fill="#0a0a0a" />
          <circle cx="995" cy="365" r="6" fill="#0a0a0a" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '64px 72px', width: '100%' }}>
          <div style={{ display: 'flex', fontSize: 26, color: ACCENT, marginBottom: 24 }}>~/martins-ngene</div>
          <div style={{ display: 'flex', fontSize: 96, fontWeight: 900, lineHeight: 0.95, letterSpacing: -2, maxWidth: 760 }}>
            SYSTEMS THAT RUN WITHOUT ME.
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#5e5e5e', marginTop: 32 }}>
            {site.name}, {site.role}
          </div>
        </div>
      </div>
    ),
    size,
  )
}
