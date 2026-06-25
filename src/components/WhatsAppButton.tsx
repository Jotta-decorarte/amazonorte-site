import { MessageCircle } from 'lucide-react'

const WA = 'https://wa.me/5592994276060'

export default function WhatsAppButton() {
  return (
    <a
      href={WA}
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
      style={{
        position: 'fixed', bottom: 24, right: 24, zIndex: 50,
        display: 'inline-flex', alignItems: 'center', gap: 8,
        background: '#25D366', color: '#fff',
        fontSize: 14, fontWeight: 700,
        padding: '14px 22px', borderRadius: 999,
        boxShadow: '0 10px 30px rgba(37,211,102,0.55)',
        transition: 'transform .2s',
        textDecoration: 'none',
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08)')}
      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
    >
      <MessageCircle size={20} />
      <span className="wa-label">WhatsApp</span>

      <style>{`
        @media (max-width: 640px) {
          .wa-label { display: none; }
          a[aria-label="Falar no WhatsApp"] { padding: 14px; }
        }
      `}</style>
    </a>
  )
}
