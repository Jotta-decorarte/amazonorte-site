import { ArrowRight, MessageCircle } from 'lucide-react'
import heroImg from '/assets/hero-Bt9XCALF.jpg'

const WA = 'https://wa.me/5592994276060'

export default function Hero() {
  return (
    <section id="home" style={{ position: 'relative', overflow: 'hidden', minHeight: 680, display: 'flex', alignItems: 'center' }} className="bg-navy-deep">

      {/* Background image + overlay */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <img src={heroImg} alt="Operação logística Amazonorte" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} />
        <div className="bg-gradient-hero" style={{ position: 'absolute', inset: 0 }} />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1280, margin: '0 auto', padding: '6rem 2rem', width: '100%' }}>
        <div className="animate-fade-up" style={{ maxWidth: 680 }}>

          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            border: '1px solid rgba(249,115,22,0.35)',
            background: 'rgba(249,115,22,0.1)',
            borderRadius: 999, padding: '6px 16px',
            fontSize: 11, fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.15em',
            color: 'oklch(84% 0.19 95)',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'oklch(84% 0.19 95)', display: 'inline-block' }} />
            27 anos de mercado
          </div>

          {/* Title */}
          <h1 style={{
            marginTop: 24,
            fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: '#fff',
          }}>
            27 anos transportando{' '}
            <span className="text-orange">soluções</span>{' '}
            para toda a Amazônia e o Brasil.
          </h1>

          {/* Description */}
          <p style={{
            marginTop: 20, fontSize: 17, color: 'rgba(255,255,255,0.75)',
            maxWidth: 560, lineHeight: 1.65,
          }}>
            Especialistas em transporte multimodal, movimentação de cargas pesadas, guindastes, terraplanagem e logística integrada — com agilidade, segurança e excelência operacional.
          </p>

          {/* CTAs */}
          <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href="#contato" className="bg-gradient-accent shadow-accent-glow" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              borderRadius: 8, padding: '16px 28px',
              fontSize: 14, fontWeight: 700, color: '#fff',
              transition: 'transform .2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            >
              Solicitar Orçamento <ArrowRight size={16} />
            </a>

            <a href={WA} target="_blank" rel="noopener" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              border: '1px solid rgba(255,255,255,0.25)',
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(8px)',
              borderRadius: 8, padding: '16px 28px',
              fontSize: 14, fontWeight: 700, color: '#fff',
              transition: 'background .2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
            >
              <MessageCircle size={16} /> Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
