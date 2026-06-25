const CLIENTES = ['Eletronorte', 'Aggreko', 'VP Flexgen', 'EBAM Amazônia Mineração', 'ITAM', 'BMJ']
const ALL = [...CLIENTES, ...CLIENTES, ...CLIENTES]

export default function Clientes() {
  return (
    <section id="clientes" style={{ background: 'var(--muted)', padding: '6rem 0' }}>
      <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', padding: '0 2rem' }}>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'oklch(84% 0.19 95)' }}>
          Clientes
        </div>
        <h2 style={{ marginTop: 12, fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontWeight: 900, letterSpacing: '-0.03em', color: 'oklch(15% 0.06 145)' }}>
          Empresas que confiam na Amazonorte Cargas.
        </h2>
      </div>

      {/* Marquee */}
      <div style={{ position: 'relative', marginTop: '3rem', overflow: 'hidden' }}>
        <div className="animate-marquee" style={{ display: 'flex', width: 'max-content', gap: 24 }}>
          {ALL.map((c, i) => (
            <div key={i} style={{
              width: 260, height: 88, flexShrink: 0,
              background: '#fff', border: '1px solid #e5e7eb',
              borderRadius: 14, display: 'grid', placeItems: 'center',
              boxShadow: 'var(--shadow-card-premium)', padding: '0 28px',
            }}>
              <span style={{ fontSize: 15, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', color: 'oklch(15% 0.06 145)', textAlign: 'center' }}>
                {c}
              </span>
            </div>
          ))}
        </div>

        {/* Fade edges */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 120, background: 'linear-gradient(to right, var(--muted), transparent)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 120, background: 'linear-gradient(to left, var(--muted), transparent)', pointerEvents: 'none' }} />
      </div>
    </section>
  )
}
