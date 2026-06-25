import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Sobre from './components/Sobre'
import Servicos from './components/Servicos'
import Equipamentos from './components/Equipamentos'
import Diferenciais from './components/Diferenciais'
import Atuacao from './components/Atuacao'
import Clientes from './components/Clientes'
import Contato from './components/Contato'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--background)', color: 'var(--foreground)' }}>
      <Header />
      <Hero />
      <Stats />
      <Sobre />
      <Servicos />
      <Equipamentos />
      <Diferenciais />
      <Atuacao />
      <Clientes />
      <Contato />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
