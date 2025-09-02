import { useRef } from 'react'
import { useCatalog } from './viewmodels/useCatalog'
import { useContact } from './viewmodels/useContact'
import { Header } from './views/Header'
import { Hero } from './views/Hero'
import { Sobre } from './views/Sobre'
import { Catalogo } from './views/Catalogo'
import { MapaLojas } from './views/MapaLojas'
import { Contato } from './views/Contato'
import { Logo } from './views/components/Brand'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="cols">
          <div>
            <Logo />
            <p style={{ marginTop: 10 }}>Tecnologia que cabe no seu bolso e no seu setup.</p>
          </div>
          <div>
            <h5>Institucional</h5>
            <a href="#">Sobre</a>
            <a href="#">Política de Privacidade</a>
            <a href="#">Trocas e Devoluções</a>
          </div>
          <div>
            <h5>Atendimento</h5>
            <a href="mailto:contato@cellgame.com">contato@cellgame.com</a>
            <a href="tel:+5511999999999">(11) 99999-9999</a>
            <a href="#">WhatsApp</a>
          </div>
        </div>
        <div style={{ marginTop: 16, color: '#9a9a9a' }}>© {new Date().getFullYear()} Cell & Game. Todos os direitos reservados.</div>
      </div>
    </footer>
  )
}

export default function App() {
  const { categoria, setCategoria, items } = useCatalog('celulares')
  const contactVM = useContact()

  const refProdutos = useRef(null)
  const refSobre = useRef(null)
  const refLojas = useRef(null)
  const refContato = useRef(null)

  const handleScrollTo = (anchor) => {
    const el =
      anchor === 'sobre' ? refSobre.current :
      anchor === 'produtos' ? refProdutos.current :
      anchor === 'lojas' ? refLojas.current :
      refContato.current
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div>
      <Header onScrollTo={handleScrollTo} />

      <Hero
        onShowCelulares={() => { setCategoria('celulares'); refProdutos.current?.scrollIntoView({ behavior: 'smooth' }) }}
        onShowGames={() => { setCategoria('games'); refProdutos.current?.scrollIntoView({ behavior: 'smooth' }) }}
        onContato={() => { refContato.current?.scrollIntoView({ behavior: 'smooth' }) }}
      />

      <div ref={refSobre}><Sobre /></div>

      <div ref={refProdutos}>
        <Catalogo
          categoria={categoria}
          onChangeCategoria={setCategoria}
          items={items}
          onQuote={(p) => { contactVM.setInteresse(p); refContato.current?.scrollIntoView({ behavior: 'smooth' }) }}
        />
      </div>

      <div ref={refLojas}><MapaLojas /></div>

      <div ref={refContato}><Contato vm={contactVM} /></div>

      <Footer />
    </div>
  )
}
