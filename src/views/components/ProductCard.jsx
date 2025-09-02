export function ProductCard({ name, desc, Icon, onQuote }) {
  return (
    <div className="card">
      <div className="thumb">{Icon ? <Icon /> : null}</div>
      <div className="card-body">
        <strong>{name}</strong>
        {desc ? <span style={{ color: '#d0d0d0', fontSize: 14 }}>{desc}</span> : null}
        <button className="add" onClick={onQuote}>Solicitar orçamento</button>
      </div>
    </div>
  )
}

