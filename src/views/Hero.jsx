import { SocialManager } from './components/SocialManager'
import { socialLinks } from '../models/socials'

export function Hero({ onShowCelulares, onShowGames, onContato }) {
  return (
    <section className="hero section-white" id="top">
      <div className="container hero-grid">
        <div>
          <h1>14 Anos de Confiança, Garantia e Segurança em São Roque & Itu</h1>
          <p className="tagline">Conheça nossos modelos e fale com a loja mais próxima.</p>
          {/* CTA removido conforme solicitação */}
          <div className="hero-bullets" style={{ marginTop: 16 }}>
            <div><strong>Atendimento</strong> especialista</div>
            <div><strong>Suporte</strong> rápido</div>
            <div><strong>Qualidade</strong> garantida</div>
          </div>
        </div>
        <div className="hero-logo-card" aria-hidden>
          <img
            className="hero-logo"
            src="https://scontent.fcgh2-1.fna.fbcdn.net/v/t39.30808-6/474586135_995986695928248_5428567210888640617_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEcw1etwNkdgu1usaFfqw6NKh69WhyAdUIqHr1aHIB1Qoo_cK0FnXKtxwcMf3GX2i_4MG1IeSxXdVM05H7Wmbyz&_nc_ohc=f7YxOwCTAa0Q7kNvwEtAuGl&_nc_oc=AdnS9kjrRgd-BAQ2x6qZeett7wtzdkm_TmQVQ0O5oLHqdr0ZM9FO8xzdVgug_ajiBcWC7IaJd1ie_WJOG1vTgsIf&_nc_zt=23&_nc_ht=scontent.fcgh2-1.fna&_nc_gid=vXnpWnZYxCaJNnBktTjDOA&oh=00_AfWzdAebkycgqhw5rXEWhTUH0kw3GJXKWfTCQlCJxImGig&oe=68BBDEDF"
            alt="Logo da loja"
          />
        </div>
      </div>
      <div className="container">
        <SocialManager links={socialLinks} />
      </div>
    </section>
  )
}
