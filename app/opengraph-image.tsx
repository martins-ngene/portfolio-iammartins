import { ImageResponse } from 'next/og'
import { site } from '@/lib/content'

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
          background: '#0f2a44',
          backgroundImage:
            'linear-gradient(rgba(127,166,207,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(127,166,207,0.16) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          color: '#e6edf5',
          fontFamily: 'sans-serif',
        }}
      >
        <svg width="1200" height="630" style={{ position: 'absolute', inset: 0 }}>
          {links.map(([a, b], i) => (
            <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#7fa6cf" strokeOpacity="0.5" strokeDasharray="4 6" />
          ))}
          {nodes.map(([x, y], i) => (
            <rect key={i} x={x - 10} y={y - 10} width="20" height="20" fill="#0f2a44" stroke="#7fa6cf" />
          ))}
          <circle cx="965" cy="130" r="6" fill="#f5c04a" />
          <circle cx="995" cy="365" r="6" fill="#f5c04a" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '64px 72px', width: '100%' }}>
          <div style={{ display: 'flex', fontSize: 26, color: '#f5c04a', marginBottom: 24 }}>~/martins-ngene</div>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, lineHeight: 0.95, letterSpacing: -2, maxWidth: 760 }}>
            Systems that keep running when nobody is watching.
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#a9bed4', marginTop: 32 }}>
            {site.name}, {site.role}
          </div>
        </div>
      </div>
    ),
    size,
  )
}
