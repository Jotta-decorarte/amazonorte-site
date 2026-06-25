import { Target, Eye, ShieldCheck, Handshake } from 'lucide-react'
import aboutImg from '/assets/about-BlFsrIbO.jpg'

const CARDS = [
  { icon: Target,      title: 'Missão',      text: 'Entregar soluções logísticas com segurança, agilidade e excelência operacional.' },
  { icon: Eye,         title: 'Visão',       text: 'Ser referência nacional em logística pesada e transporte multimodal na Amazônia.' },
  { icon: ShieldCheck, title: 'Segurança',   text: 'Frota monitorada, equipe certificada e protocolos rigorosos em cada operação.' },
  { icon: Handshake,   title: 'Compromisso', text: 'Relações duradouras pautadas em ética, confiança e resultado para o cliente.' },
]

export default function Sobre() {
  return (
    <section id="sobre" style={{ background: 'var(--muted)', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Two-column */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'center' }}>

          {/* Image */}
          <div style={{ position: 'relative' }}>
            <img src={aboutImg} alt="Guindaste Amazonorte" loading="lazy"
              style={{ borderRadius: 16, boxShadow: 'var(--shadow-elegant)', width: '100%' }} />
            <div className="bg-gradient-accent shadow-accent-glow" style={{
              position: 'absolute', bottom: -24, right: -24,
              borderRadius: 12, padding: '20px 24px', color: '#fff',
            }}>
              <div style={{ fontSize: '2.4rem', fontWeight: 900, lineHeight: 1 }}>27+</div>
              <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', marginTop: 4 }}>
                anos de excelência
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'oklch(84% 0.19 95)' }}>
              A empresa
            </div>
            <h2 style={{ marginTop: 12, fontSize: 'clamp(1.8rem,3.5vw,3rem)', fontWeight: 900, letterSpacing: '-0.03em', color: 'oklch(15% 0.06 145)', lineHeight: 1.1 }}>
              Excelência em logística<br />e infraestrutura.
            </h2>
            <p style={{ marginTop: 20, fontSize: 15, color: 'var(--muted-foreground)', lineHeight: 1.75 }}>
              A Amazonorte Cargas Express atua há mais de 27 anos oferecendo soluções em transporte multimodal, cargas especiais, movimentação e remoção de equipamentos pesados, além de terraplanagem e locação de máquinas para obras urbanas e rurais.
            </p>
            <p style={{ marginTop: 16, fontSize: 15, color: 'var(--muted-foreground)', lineHeight: 1.75 }}>
              Nossa estrutura conta com frota monitorada via satélite, equipamentos especializados e profissionais capacitados para garantir eficiência, segurança e confiabilidade em cada operação.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, marginTop: '4rem' }}>
          {CARDS.map(c => {
            const Icon = c.icon
            return (
              <div key={c.title}
                style={{
                  background: '#fff', border: '1px solid #e5e7eb',
                  borderRadius: 14, padding: 24,
                  boxShadow: 'var(--shadow-card-premium)',
                  transition: 'transform .2s, box-shadow .2s',
                  cursor: 'default',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-elegant)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow-card-premium)' }}
              >
                <div className="bg-gradient-accent" style={{ width: 48, height: 48, borderRadius: 10, display: 'grid', placeItems: 'center' }}>
                  <Icon size={22} color="oklch(84% 0.19 95)" strokeWidth={2} />
                </div>
                <h3 style={{ marginTop: 18, fontSize: 16, fontWeight: 700, color: 'oklch(15% 0.06 145)' }}>{c.title}</h3>
                <p style={{ marginTop: 8, fontSize: 13, color: 'var(--muted-foreground)', lineHeight: 1.6 }}>{c.text}</p>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          #sobre > div > div:first-child { grid-template-columns: 1fr !important; }
          #sobre > div > div:last-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          #sobre > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
