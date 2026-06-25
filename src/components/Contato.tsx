import { ArrowRight, MessageCircle } from 'lucide-react'
import heroImg from '/assets/hero-Bt9XCALF.jpg'

const WA = 'https://wa.me/5592994276060'

export default function Contato() {
  return (
    <section id="contato" style={{ position: 'relative', overflow: 'hidden', padding: '6rem 2rem' }} className="bg-navy-deep">

      {/* BG */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <img src={heroImg} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3 }} loading="lazy" />
        <div className="bg-gradient-hero" style={{ position: 'absolute', inset: 0 }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{
          fontSize: 'clamp(1.8rem,3.5vw,3rem)', fontWeight: 900,
          letterSpacing: '-0.03em', color: '#fff', lineHeight: 1.1,
        }}>
          Sua carga nas mãos de quem entende de{' '}
          <span className="text-orange">grandes operações</span>.
        </h2>
        <p style={{ marginTop: 18, fontSize: 16, color: 'rgba(255,255,255,0.75)', maxWidth: 600, margin: '18px auto 0' }}>
          Conte com uma empresa com mais de 27 anos de experiência, estrutura completa e excelência em logística e infraestrutura.
        </p>

        <div style={{ marginTop: 36, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
          <a href="mailto:contato@amazonortecargas.com.br" className="bg-gradient-accent shadow-accent-glow" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            borderRadius: 8, padding: '16px 28px',
            fontSize: 14, fontWeight: 700, color: '#fff',
            transition: 'transform .2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Solicitar Orçamento <ArrowRight size={16} />
          </a>

          <a href={WA} target="_blank" rel="noopener" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            border: '1px solid rgba(255,255,255,0.25)',
            background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(8px)',
            borderRadius: 8, padding: '16px 28px',
            fontSize: 14, fontWeight: 700, color: '#fff',
            transition: 'background .2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
          >
            <MessageCircle size={16} /> Falar com Especialista
          </a>
        </div>
      </div>
    </section>
  )
}
