import { useState } from 'react'
import { Truck, Menu, X } from 'lucide-react'

const WA = 'https://wa.me/5592994276060'

const NAV = [
  { label: 'Home',         href: '#home' },
  { label: 'Sobre',        href: '#sobre' },
  { label: 'Serviços',     href: '#servicos' },
  { label: 'Equipamentos', href: '#equipamentos' },
  { label: 'Área de Atuação', href: '#atuacao' },
  { label: 'Clientes',     href: '#clientes' },
  { label: 'Contato',      href: '#contato' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        backgroundColor: 'rgba(10,22,40,0.97)',
      }}
      className="backdrop-blur-nav"
    >
      {/* Desktop bar */}
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '0 2rem',
        height: 80,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
      }}>
        {/* Logo */}
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          <div className="bg-gradient-accent shadow-accent-glow" style={{
            width: 44, height: 44, borderRadius: 10,
            display: 'grid', placeItems: 'center',
          }}>
            <Truck size={22} color="#fff" strokeWidth={2.5} />
          </div>
          <div style={{ lineHeight: 1.2 }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#fff', letterSpacing: '-0.02em' }}>
              AMAZONORTE
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.18em', color: 'oklch(84% 0.19 95)' }}>
              Cargas Express
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }}
          className="hidden-mobile">
          {NAV.map(n => (
            <a key={n.href} href={n.href} style={{
              fontSize: 14, fontWeight: 500,
              color: 'rgba(255,255,255,0.8)',
              transition: 'color .2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.8)')}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href="#contato" className="bg-gradient-accent shadow-accent-glow hidden-mobile" style={{
            borderRadius: 8, padding: '10px 22px',
            fontSize: 14, fontWeight: 700, color: '#fff',
            transition: 'transform .2s',
            display: 'inline-block',
          }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Solicitar Orçamento
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="show-mobile"
            style={{
              width: 40, height: 40, borderRadius: 8,
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#fff', display: 'none',
              placeItems: 'center',
            }}
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          backgroundColor: 'oklch(15% 0.06 145)',
          padding: '16px',
        }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {NAV.map(n => (
              <a key={n.href} href={n.href}
                onClick={() => setOpen(false)}
                style={{
                  borderRadius: 8, padding: '10px 14px',
                  fontSize: 14, fontWeight: 500,
                  color: 'rgba(255,255,255,0.8)',
                  transition: 'background .2s, color .2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#fff' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.8)' }}
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      <style>{`
        @media (min-width: 1024px) {
          .show-mobile { display: none !important; }
          .hidden-mobile { display: flex !important; }
        }
        @media (max-width: 1023px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: grid !important; }
        }
      `}</style>
    </header>
  )
}
