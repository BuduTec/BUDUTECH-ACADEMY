import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'BuduTech Academy';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #041631 0%, #0B3B6E 55%, #082A5E 100%)',
          padding: '60px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: '#15965C',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#041631',
            }}
          >
            BT
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: '#ffffff', fontSize: '20px', fontWeight: '800' }}>
              BUDUTECH ACADEMY
            </span>
            <span style={{ color: '#15965C', fontSize: '12px', fontWeight: '700', letterSpacing: '1px' }}>
              AI, DIGITAL SKILLS AND BUSINESS SETUP
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '850px' }}>
          <div
            style={{
              display: 'flex',
              color: '#15965C',
              fontSize: '18px',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
            }}
          >
            Practical Learning, Port Harcourt, Nigeria
          </div>
          <div
            style={{
              color: '#ffffff',
              fontSize: '48px',
              fontWeight: '900',
              lineHeight: 1.15,
            }}
          >
            Learn practical skills for work and business.
          </div>
          <div style={{ color: '#C3D0DF', fontSize: '22px', lineHeight: 1.4 }}>
            AI and Digital Skills, CAC Business Setup, Coursera Shortcut
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', color: '#B9CDE8', fontSize: '16px' }}>
          <span>Online and Self-Paced</span>
          <span>•</span>
          <span>Clear, Step-by-Step Lessons</span>
          <span>•</span>
          <span>Honest Guidance</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
