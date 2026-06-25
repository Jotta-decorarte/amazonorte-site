import { Truck, MapPin, Phone, Mail, Handshake } from 'lucide-react'

const NAV = [
  { label: 'Home',         href: '#home' },
  { label: 'Sobre',        href: '#sobre' },
  { label: 'Serviços',     href: '#servicos' },
  { label: 'Equipamentos', href: '#equipamentos' },
  { label: 'Área de Atuação', href: '#atuacao' },
  { label: 'Clientes',     href: '#clientes' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'oklch(15% 0.06 145)', color: 'rgba(255,255,255,0.8)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '4rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1.5fr', gap: '2.5rem' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="bg-gradient-accent shadow-accent-glow" style={{ width: 44, height: 44, borderRadius: 10, display: 'grid', placeItems: 'center' }}>
                <Truck size={22} color="#fff" strokeWidth={2.5} />
              </div>
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: 18, fontWeight: 900, color: '#fff', letterSpacing: '-0.02em' }}>AMAZONORTE</div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.18em', color: 'oklch(84% 0.19 95)' }}>Cargas Express</div>
              </div>
            </div>
            <p style={{ marginTop: 18, fontSize: 13, lineHeight: 1.7, color: 'rgba(255,255,255,0.55)', maxWidth: 360 }}>
              Há mais de 27 anos movendo a logística da Amazônia com excelência. Transporte multimodal, cargas pesadas, guindastes e infraestrutura.
            </p>
            <div style={{
              marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 10,
              border: '1px solid rgba(249,115,22,0.3)', background: 'rgba(249,115,22,0.06)',
              borderRadius: 10, padding: '12px 16px', fontSize: 13, fontWeight: 600,
              color: 'oklch(84% 0.19 95)',
            }}>
              <Handshake size={18} />
              +27 anos movendo a Amazônia com excelência
            </div>
          </div>

          {/* Nav */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#fff' }}>Navegação</div>
            <ul style={{ marginTop: 14, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {NAV.map(n => (
                <li key={n.href}>
                  <a href={n.href} style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', transition: 'color .2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'oklch(84% 0.19 95)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#fff' }}>Contato</div>
            <ul style={{ marginTop: 14, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <MapPin size={16} color="oklch(84% 0.19 95)" style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>
                  Av. Lourenço da Silva Braga, 100<br />Centro — Manaus/AM · CEP 69005-015
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <Phone size={16} color="oklch(84% 0.19 95)" style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>
                  (92) 3622-0304<br />(92) 99427-6060
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <Mail size={16} color="oklch(84% 0.19 95)" style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>
                  contato@amazonortecargas.com.br<br />operacional@amazonortecargas.com.br
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{
          marginTop: '3rem', paddingTop: 20,
          borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
          fontSize: 12, color: 'rgba(255,255,255,0.4)',
        }}>
          <div>© {new Date().getFullYear()} Amazonorte Cargas Express. Todos os direitos reservados.</div>
          <div>Manaus · Amazonas · Brasil</div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) { footer > div > div:first-child { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 640px)  { footer > div > div:first-child { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  )
}
