import { ImageResponse } from 'next/og';

export const alt = 'Dinesh Patel — AI/ML and Full-Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start',
      width: '100%', height: '100%', padding: 90, color: '#ffffff',
      background: 'linear-gradient(135deg,#0b1220,#112d3c 60%,#075b5a)',
      fontFamily: 'sans-serif'
    }}>
      <div style={{ fontSize: 28, color: '#7ee1cc', letterSpacing: 4 }}>AI / ML • FULL-STACK • GENERATIVE AI</div>
      <div style={{ fontSize: 88, fontWeight: 800, marginTop: 25 }}>Dinesh Patel</div>
      <div style={{ fontSize: 36, color: '#d5e8ef', marginTop: 14 }}>Projects, experience & technical portfolio</div>
      <div style={{ fontSize: 25, color: '#9fb5bf', marginTop: 45 }}>dineshpatel.dpdns.org</div>
    </div>,
    size
  );
}
