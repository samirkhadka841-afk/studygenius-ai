import { useRef, useMemo } from 'react';

export function Logo3D() {
  const faces = useMemo(() => [
    { label: 'AI', sub: 'Tutor', color: 'from-indigo-600 to-blue-700', icon: '🤖', r: '0deg' },
    { label: 'Flash', sub: 'Cards', color: 'from-emerald-600 to-teal-700', icon: '🃏', r: '72deg' },
    { label: 'PDF', sub: 'Summary', color: 'from-cyan-600 to-blue-700', icon: '📄', r: '144deg' },
    { label: 'Notes', sub: 'Generator', color: 'from-amber-600 to-orange-700', icon: '📝', r: '216deg' },
    { label: 'Planner', sub: '& Goals', color: 'from-sky-600 to-indigo-700', icon: '📅', r: '288deg' },
    { label: 'Exam', sub: 'Prep', color: 'from-rose-600 to-pink-700', icon: '📝', r: '360deg' },
  ], []);

  const radius = 220;
  const cx = 192;
  const cy = 192;

  return (
    <div style={{ width: 384, height: 384, position: 'relative' }}>
      <svg viewBox="0 0 384 384" style={{ width: '100%', height: '100%' }}>
        <defs>
          {faces.map((face, i) => (
            <linearGradient key={i} id={`grad${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={face.color.includes('indigo') ? '#6366f1' : face.color.includes('emerald') ? '#10b981' : face.color.includes('cyan') ? '#06b6d4' : face.color.includes('amber') ? '#f59e0b' : face.color.includes('sky') ? '#0ea5e9' : face.color.includes('rose') ? '#e11d48' : '#818cf8'} />
              <stop offset="100%" stopColor={face.color.includes('indigo') ? '#4f46e5' : face.color.includes('emerald') ? '#059669' : face.color.includes('cyan') ? '#2563eb' : face.color.includes('amber') ? '#d97706' : face.color.includes('sky') ? '#4f46e5' : face.color.includes('rose') ? '#be185d' : '#7c3aed'} />
            </linearGradient>
          ))}
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

        {faces.map((face, i) => {
          const angleDeg = (i / 6) * 360 + 10;
          const angleRad = (angleDeg * Math.PI) / 180;
          const x = cx + Math.cos(angleRad) * radius;
          const y = cy + Math.sin(angleRad) * radius;
          const textR = radius - 50;

          const tx = cx + Math.cos(angleRad) * textR;
          const ty = cy + Math.sin(angleRad) * textR;

          return (
            <g key={i} filter="url(#glow)">
              <circle cx={x} cy={y} r={45} fill={`url(#grad${i})`} opacity="0.85" />
              <circle cx={x} cy={y} r={45} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              <text
                x={tx}
                y={ty - 6}
                textAnchor="middle"
                fill="white"
                fontSize="13"
                fontWeight="700"
                fontFamily="system-ui"
              >
                {face.label}
              </text>
              <text
                x={tx}
                y={ty + 14}
                textAnchor="middle"
                fill="rgba(255,255,255,0.7)"
                fontSize="10"
                fontFamily="system-ui"
              >
                {face.sub}
              </text>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="3,3" />
            </g>
          );
        })}

        <circle cx={cx} cy={cy} r={70} fill="url(#grad0)" opacity="0.3" filter="url(#glow)" />
        <text x={cx} y={cy - 5} textAnchor="middle" fill="white" fontSize="28" fontWeight="900" fontFamily="system-ui">STUDY</text>
        <text x={cx} y={cy + 25} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="14" fontWeight="500" fontFamily="system-ui">GENIUS</text>
      </svg>
    </div>
  );
}
