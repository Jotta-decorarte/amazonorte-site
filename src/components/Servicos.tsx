import { Truck, Construction, Wrench, Mountain, Anchor, Plane, FileCheck, ArrowRight } from 'lucide-react'

const SERVICES = [
  { icon: Truck,        title: 'Transporte Multimodal',         text: 'Rodoviário e fluvial para todo o Amazonas e demais regiões do Brasil.' },
  { icon: Construction, title: 'Movimentação de Cargas Pesadas', text: 'Carga, descarga e remoção com equipamentos especializados.' },
  { icon: Wrench,       title: 'Guindastes e Munck',             text: 'Operações de 30, 60, 90 e 120 toneladas.' },
  { icon: Mountain,     title: 'Terraplanagem',                  text: 'Serviços completos para obras urbanas e rurais.' },
  { icon: Anchor,       title: 'Locação de Máquinas',            text: 'Equipamentos modernos, revisados e prontos para operar.' },
  { icon: Plane,        title: 'Agenciamento de Cargas Aéreas',  text: 'Atendimento para todo o território nacional.' },
  { icon: FileCheck,    title: 'Assessoria Aduaneira',           text: 'Suporte completo em importação e exportação.' },
]

export default function Servicos() {
  return (
    <section id="servicos" style={{ background: '#fff', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'oklch(84% 0.19 95)' }}>
            Serviços
          </div>
          <h2 style={{ marginTop: 12, fontSize: 'clamp(1.8rem,3.5vw,3rem)', fontWeight: 900, letterSpacing: '-0.03em', color: 'oklch(15% 0.06 145)' }}>
            Soluções completas para grandes operações.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginTop: '3.5rem' }}>
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={s.title}
                className="group"
                style={{
                  position: 'relative', overflow: 'hidden',
                  background: '#fff', border: '1px solid #e5e7eb',
                  borderRadius: 14, padding: 28,
                  boxShadow: 'var(--shadow-card-premium)',
                  transition: 'transform .2s, border-color .3s, box-shadow .2s',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.borderColor = 'rgba(249,115,22,0.35)'
                  e.currentTarget.style.boxShadow = 'var(--shadow-elegant)'
                  const bar = e.currentTarget.querySelector('.service-bar') as HTMLElement
                  if (bar) bar.style.transform = 'scaleX(1)'
                  const more = e.currentTarget.querySelector('.svc-more') as HTMLElement
                  if (more) more.style.opacity = '1'
                  const icon = e.currentTarget.querySelector('.svc-icon') as HTMLElement
                  if (icon) { icon.style.background = 'oklch(15% 0.06 145)' }
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = ''
                  e.currentTarget.style.borderColor = '#e5e7eb'
                  e.currentTarget.style.boxShadow = 'var(--shadow-card-premium)'
                  const bar = e.currentTarget.querySelector('.service-bar') as HTMLElement
                  if (bar) bar.style.transform = 'scaleX(0)'
                  const more = e.currentTarget.querySelector('.svc-more') as HTMLElement
                  if (more) more.style.opacity = '0'
                  const icon = e.currentTarget.querySelector('.svc-icon') as HTMLElement
                  if (icon) { icon.style.background = 'var(--muted)' }
                }}
              >
                {/* Top accent bar */}
                <div className="service-bar" style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  transformOrigin: 'left', transform: 'scaleX(0)',
                  background: 'linear-gradient(90deg, oklch(15% 0.06 145), oklch(22% 0.09 145))',
                  transition: 'transform .5s ease',
                }} />

                {/* Number */}
                <div style={{ position: 'absolute', right: 16, top: 16, fontSize: '3rem', fontWeight: 900, color: '#f3f4f6', lineHeight: 1 }}>
                  {String(i + 1).padStart(2, '0')}
                </div>

                {/* Icon */}
                <div className="svc-icon" style={{
                  width: 52, height: 52, borderRadius: 10,
                  background: 'var(--muted)', display: 'grid', placeItems: 'center',
                  transition: 'background .3s',
                }}>
                  <Icon size={26} color="oklch(15% 0.06 145)" strokeWidth={1.8} />
                </div>

                <h3 style={{ marginTop: 22, fontSize: 18, fontWeight: 700, color: 'oklch(15% 0.06 145)' }}>{s.title}</h3>
                <p style={{ marginTop: 8, fontSize: 13, color: 'var(--muted-foreground)', lineHeight: 1.6 }}>{s.text}</p>

                <div className="svc-more" style={{
                  marginTop: 18, display: 'inline-flex', alignItems: 'center', gap: 6,
                  fontSize: 13, fontWeight: 700, color: 'oklch(84% 0.19 95)',
                  opacity: 0, transition: 'opacity .3s',
                }}>
                  Saiba mais <ArrowRight size={14} />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) { #servicos .svc-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 640px)  { #servicos .svc-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
