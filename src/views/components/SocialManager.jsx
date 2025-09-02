function YoutubeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="6" width="20" height="12" rx="3" fill="#161616" stroke="#2a2a2a" />
      <path d="M10 9.5L15 12L10 14.5V9.5Z" fill="#ff6600" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="5" y="5" width="14" height="14" rx="4" fill="#161616" stroke="#2a2a2a" />
      <circle cx="12" cy="12" r="3" fill="#ff6600" />
      <circle cx="16.2" cy="7.8" r="1.1" fill="#9a9a9a" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="3" width="16" height="18" rx="3" fill="#161616" stroke="#2a2a2a" />
      <path d="M13 10h2V8h-2c-1.1 0-2 .9-2 2v2H9v2h2v4h2v-4h2v-2h-2v-2c0-.55.45-1 1-1Z" fill="#ff6600" />
    </svg>
  )
}

const icons = {
  youtube: YoutubeIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
}

export function SocialManager({ links = [], stacked = false }) {
  return (
    <section className={`social${stacked ? ' stacked' : ''}`}>

      <div className="social-grid">
        {links.map((s) => {
          const Icon = icons[s.id] || icons.instagram
          return (
            <a
              className="social-card"
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Abrir ${s.name}`}
            >
              <div className="social-row">
                <span className="social-icon"><Icon /></span>
                <div className="social-meta">
                  <strong>{s.name}</strong>
                  <span className="handle">{s.handle}</span>
                </div>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
