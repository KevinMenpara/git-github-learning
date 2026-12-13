import { ImageResponse } from 'next/og';
import { navItems, topics } from '../lib/topics';
import { siteName } from '../lib/site';

export const dynamic = 'force-static';

/** Social preview image: the guide's name and its phases as a commit line. */
export function GET() {
  const phases = navItems.length;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', background: 'linear-gradient(135deg, #eff6ff, #e0e7ff)', color: '#111827' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{siteName}</div>
          <div style={{ display: 'flex', fontSize: 38, color: '#374151', marginTop: 20 }}>
            {`A free, step-by-step guide: ${topics.length} topics in ${phases} sections`}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ display: 'flex', width: 34, height: 34, borderRadius: 17, border: '6px solid #1d4ed8', background: i === 8 ? '#1d4ed8' : '#fff' }} />
              {i < 8 && <div style={{ display: 'flex', width: 80, height: 6, background: '#1d4ed8' }} />}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#1f2937' }}>From your first commit to rebasing, bisect, Actions and Git internals</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
