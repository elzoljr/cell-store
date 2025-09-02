import { Logo } from './components/Brand'

export function Header({ onScrollTo }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" aria-label="Logo da loja">
          <img
            className="brand-img"
            src="https://scontent.fcgh2-1.fna.fbcdn.net/v/t39.30808-6/474586135_995986695928248_5428567210888640617_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEcw1etwNkdgu1usaFfqw6NKh69WhyAdUIqHr1aHIB1Qoo_cK0FnXKtxwcMf3GX2i_4MG1IeSxXdVM05H7Wmbyz&_nc_ohc=f7YxOwCTAa0Q7kNvwEtAuGl&_nc_oc=AdnS9kjrRgd-BAQ2x6qZeett7wtzdkm_TmQVQ0O5oLHqdr0ZM9FO8xzdVgug_ajiBcWC7IaJd1ie_WJOG1vTgsIf&_nc_zt=23&_nc_ht=scontent.fcgh2-1.fna&_nc_gid=vXnpWnZYxCaJNnBktTjDOA&oh=00_AfWzdAebkycgqhw5rXEWhTUH0kw3GJXKWfTCQlCJxImGig&oe=68BBDEDF"
            alt="Logo da loja"
          />
        </a>
        <nav className="nav">
          <a href="#sobre" onClick={(e) => { e.preventDefault(); onScrollTo('sobre') }}>Sobre</a>
          <a href="#produtos" onClick={(e) => { e.preventDefault(); onScrollTo('produtos') }}>Catálogo</a>
          <a href="#lojas" onClick={(e) => { e.preventDefault(); onScrollTo('lojas') }}>Lojas</a>
          <a href="#contato" onClick={(e) => { e.preventDefault(); onScrollTo('contato') }}>Contato</a>
        </nav>
        <div className="actions">
          <button className="btn btn-primary" onClick={() => onScrollTo('contato')}>Fale Conosco</button>
        </div>
      </div>
    </header>
  )
}
