const STATS = [
  { value: '+27',   label: 'anos de experiência' },
  { value: '+1000', label: 'operações realizadas' },
  { value: '100%',  label: 'região Norte atendida' },
  { value: 'BR',    label: 'operação nacional' },
]

export default function Stats() {
  return (
    <div style={{ borderTop: '1px solid #e5e7eb', borderBottom: '1px solid #e5e7eb', background: '#fff' }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        padding: '2.5rem 2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
      }}>
        {STATS.map((s, i) => (
          <div key={s.label} style={{
            textAlign: 'center',
            padding: '12px 16px',
            borderRight: i < STATS.length - 1 ? '1px solid #e5e7eb' : 'none',
          }}>
            <div style={{ fontSize: 'clamp(1.8rem,3vw,2.4rem)', fontWeight: 900, color: 'oklch(15% 0.06 145)', letterSpacing: '-0.03em' }}>
              {s.value}
            </div>
            <div style={{ marginTop: 4, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#9ca3af' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  )
}
