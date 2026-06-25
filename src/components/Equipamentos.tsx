import { CircleCheck, ShieldCheck } from 'lucide-react'
import equipImg from '/assets/equipment-VQao7S_B.jpg'

const ITEMS = [
  'Guindastes até 120 toneladas',
  'Empilhadeiras até 7 toneladas',
  'Munck 15, 23 e 60 toneladas',
  'Scania R440',
  'Carretas prancha',
  'Caminhão baú',
  'Retroescavadeiras',
  'Escavadeiras hidráulicas',
  'Pá carregadeiras',
  'Tratores de esteira',
  'Rolo compactador',
  'Mini carregadeiras',
  'Utilitários',
]

export default function Equipamentos() {
  return (
    <section id="equipamentos" style={{ background: 'var(--muted)', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3rem', alignItems: 'start' }}>

          {/* Left sticky */}
          <div style={{ position: 'sticky', top: '7rem' }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'oklch(84% 0.19 95)' }}>
              Frota & equipamentos
            </div>
            <h2 style={{ marginTop: 12, fontSize: 'clamp(1.8rem,3.5vw,3rem)', fontWeight: 900, letterSpacing: '-0.03em', color: 'oklch(15% 0.06 145)', lineHeight: 1.1 }}>
              Estrutura completa para qualquer desafio.
            </h2>
            <img src={equipImg} alt="Equipamentos Amazonorte" loading="lazy"
              style={{ marginTop: '2rem', borderRadius: 14, boxShadow: 'var(--shadow-elegant)', width: '100%' }} />

            {/* Trust badge */}
            <div style={{
              marginTop: 24, display: 'flex', alignItems: 'flex-start', gap: 16,
              border: '1px solid rgba(249,115,22,0.3)',
              background: 'rgba(249,115,22,0.05)',
              borderRadius: 14, padding: 20,
            }}>
              <div className="bg-gradient-accent" style={{ width: 46, height: 46, flexShrink: 0, borderRadius: 10, display: 'grid', placeItems: 'center' }}>
                <ShieldCheck size={22} color="#fff" strokeWidth={2} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'oklch(15% 0.06 145)' }}>Selo de Confiança Amazonorte</div>
                <p style={{ marginTop: 4, fontSize: 12, color: 'var(--muted-foreground)' }}>
                  Equipamentos com manutenção preventiva e máxima segurança.
                </p>
              </div>
            </div>
          </div>

          {/* Right grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {ITEMS.map(item => (
              <div key={item}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  background: '#fff', border: '1px solid #e5e7eb',
                  borderRadius: 10, padding: '16px 20px',
                  boxShadow: 'var(--shadow-card-premium)',
                  transition: 'border-color .2s, transform .2s',
                  cursor: 'default',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(10,22,40,0.25)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.transform = '' }}
              >
                <div className="bg-gradient-accent" style={{ width: 38, height: 38, flexShrink: 0, borderRadius: 8, display: 'grid', placeItems: 'center' }}>
                  <CircleCheck size={18} color="oklch(84% 0.19 95)" strokeWidth={2} />
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'oklch(15% 0.06 145)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          #equipamentos > div > div { grid-template-columns: 1fr !important; }
          #equipamentos > div > div > div:first-child { position: static !important; }
        }
        @media (max-width: 640px) {
          #equipamentos > div > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
