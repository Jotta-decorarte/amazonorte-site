import { MapPin } from 'lucide-react'

const REGIOES = [
  'Manaus', 'Tabatinga', 'Tefé', 'Parintins', 'Coari',
  'Humaitá', 'São Gabriel da Cachoeira', 'Boa Vista',
  'Roraima', 'Portos nacionais', 'Aeroportos nacionais',
]

const PONTOS = [
  { x: 165, y: 195, l: 'Manaus',    pulse: true },
  { x: 110, y: 170, l: 'Tabatinga', pulse: false },
  { x: 145, y: 178, l: 'Tefé',      pulse: false },
  { x: 215, y: 178, l: 'Parintins', pulse: false },
  { x: 200, y: 240, l: 'Humaitá',   pulse: false },
  { x: 180, y: 130, l: 'Boa Vista', pulse: false },
]

export default function Atuacao() {
  return (
    <section id="atuacao" style={{ background: '#fff', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'start' }}>

          {/* Text */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'oklch(84% 0.19 95)' }}>
              Área de atuação
            </div>
            <h2 style={{ marginTop: 12, fontSize: 'clamp(1.8rem,3.5vw,3rem)', fontWeight: 900, letterSpacing: '-0.03em', color: 'oklch(15% 0.06 145)', lineHeight: 1.1 }}>
              Atendemos todo o Amazonas e principais regiões do Brasil.
            </h2>
            <p style={{ marginTop: 18, color: 'var(--muted-foreground)' }}>
              Da capital ao interior, da Amazônia ao Brasil. Levamos sua carga onde for preciso.
            </p>
            <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {REGIOES.map(r => (
                <div key={r} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  background: 'var(--muted)', border: '1px solid #e5e7eb',
                  borderRadius: 999, padding: '8px 16px',
                  fontSize: 13, fontWeight: 600, color: 'oklch(15% 0.06 145)',
                }}>
                  <MapPin size={13} color="oklch(84% 0.19 95)" />
                  {r}
                </div>
              ))}
            </div>
          </div>

          {/* SVG Map */}
          <div style={{
            aspectRatio: '1', borderRadius: 18, overflow: 'hidden',
            background: 'linear-gradient(135deg, oklch(15% 0.06 145), oklch(20% 0.07 145))',
            position: 'relative', boxShadow: 'var(--shadow-elegant)',
          }}>
            <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.9 }}>
              <defs>
                <radialGradient id="gmap" cx="50%" cy="50%">
                  <stop offset="0%" stopColor="#FACC15" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path
                d="M80 120 Q60 180 80 240 Q90 290 140 320 Q200 340 260 320 Q310 300 330 250 Q340 200 320 150 Q300 110 250 90 Q180 70 120 90 Z"
                fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"
              />
              <path
                d="M100 160 Q130 140 170 145 Q220 150 250 170 Q280 190 270 220 Q250 250 200 245 Q140 240 110 210 Q90 180 100 160 Z"
                fill="url(#gmap)" stroke="#FACC15" strokeWidth="1.5" strokeDasharray="3 3"
              />
              {PONTOS.map(p => (
                <g key={p.l}>
                  <circle cx={p.x} cy={p.y} r="6" fill="#FACC15">
                    {p.pulse && <animate attributeName="r" values="6;9;6" dur="2s" repeatCount="indefinite" />}
                  </circle>
                  <circle cx={p.x} cy={p.y} r="3" fill="#fff" />
                  <text x={p.x + 12} y={p.y + 4} fill="#fff" fontSize="11" fontWeight="700">{p.l}</text>
                </g>
              ))}
            </svg>

            {/* Legend */}
            <div style={{
              position: 'absolute', bottom: 20, left: 20, right: 20,
              background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 12, padding: '14px 18px',
            }}>
              <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'oklch(84% 0.19 95)' }}>
                Cobertura
              </div>
              <div style={{ marginTop: 4, fontSize: 13, fontWeight: 600, color: '#fff' }}>
                Região Norte + Nacional
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) { #atuacao > div > div { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
