import { Satellite, Users, MapPin, Truck, Clock, Handshake, Shield, Globe } from 'lucide-react'
import fleetImg from '/assets/fleet-DdUqTVbw.jpg'

const ITEMS = [
  { icon: Satellite,  title: 'Monitoramento via satélite' },
  { icon: Users,      title: 'Equipe especializada' },
  { icon: MapPin,     title: 'Operação em áreas remotas' },
  { icon: Truck,      title: 'Frota moderna' },
  { icon: Clock,      title: 'Atendimento ágil' },
  { icon: Handshake,  title: '27 anos de experiência' },
  { icon: Shield,     title: 'Segurança operacional' },
  { icon: Globe,      title: 'Cobertura nacional' },
]

export default function Diferenciais() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', padding: '6rem 2rem' }} className="bg-navy-deep">

      {/* BG */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.2 }}>
        <img src={fleetImg} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
        <div className="bg-gradient-hero" style={{ position: 'absolute', inset: 0 }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1280, margin: '0 auto' }}>

        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'oklch(84% 0.19 95)' }}>
            Diferenciais
          </div>
          <h2 style={{ marginTop: 12, fontSize: 'clamp(1.8rem,3.5vw,3rem)', fontWeight: 900, letterSpacing: '-0.03em', color: '#fff' }}>
            Por que escolher a Amazonorte.
          </h2>
          <p style={{ marginTop: 14, color: 'rgba(255,255,255,0.7)' }}>
            Tecnologia, experiência e estrutura para operações de qualquer escala.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginTop: '3.5rem' }}>
          {ITEMS.map(item => {
            const Icon = item.icon
            return (
              <div key={item.title}
                style={{
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(8px)',
                  borderRadius: 14, padding: 24,
                  transition: 'transform .2s, border-color .3s, background .3s',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.borderColor = 'rgba(249,115,22,0.4)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = ''
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                }}
              >
                <div className="bg-gradient-accent shadow-accent-glow" style={{ width: 46, height: 46, borderRadius: 10, display: 'grid', placeItems: 'center' }}>
                  <Icon size={22} color="#fff" strokeWidth={2} />
                </div>
                <h3 style={{ marginTop: 18, fontSize: 14, fontWeight: 700, color: '#fff' }}>{item.title}</h3>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) { .diff-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 640px)  { .diff-grid { grid-template-columns: 1fr 1fr !important; } }
      `}</style>
    </section>
  )
}
