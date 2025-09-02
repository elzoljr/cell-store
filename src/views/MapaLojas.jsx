import { stores } from '../models/stores'

export function MapaLojas() {
  return (
    <section className="section-gray" id="lojas">
      <div className="container map">
        <h2>Nossas Lojas</h2>
        <div className="map-grid">
          {stores.map((l) => (
            <div key={l.nome} className="map-card">
              <strong>{l.nome}</strong>
              <span style={{ color: '#cfcfcf' }}>{l.endereco}</span>
              <div className="map-frame">
                <iframe
                  title={l.nome}
                  src={l.mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
