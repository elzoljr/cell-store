import { ProductCard } from './components/ProductCard'
import { GamepadIcon, PhoneIcon } from './components/Brand'

export function Catalogo({ categoria, onChangeCategoria, items, onQuote }) {
  const Icon = categoria === 'celulares' ? PhoneIcon : GamepadIcon
  return (
    <section className="section-white" id="produtos">
      <div className="container" style={{ paddingTop: '10px' }}>
        <div className="catalog-cta">
          <button className="btn btn-primary" onClick={() => onChangeCategoria('celulares')}>Ver Celulares</button>
          <button className="btn btn-ghost" onClick={() => onChangeCategoria('games')}>Ver Games</button>
        </div>
        <div className="grid">
          {items.map((p) => (
            <ProductCard key={p.id} name={p.name} desc={p.desc} Icon={Icon} onQuote={() => onQuote(p.name)} />
          ))}
        </div>
      </div>
    </section>
  )
}
