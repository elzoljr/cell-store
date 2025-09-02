const ORANGE = '#ff6600'

export function Logo() {
  return (
    <span className="brand">
      <span className="brand-badge" aria-hidden>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="4" width="20" height="16" rx="3" fill="#0b0b0b" stroke="#121212" />
          <rect x="4.5" y="6.5" width="15" height="11" rx="1.5" fill="#111" stroke="#222" />
          <circle cx="19" cy="18" r="1.4" fill={ORANGE} />
        </svg>
      </span>
      Cell & Game
    </span>
  )
}

export function PhoneIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
      <rect x="7" y="2" width="10" height="20" rx="2.5" fill="#161616" stroke="#2a2a2a" />
      <rect x="9" y="5" width="6" height="12" rx="1.2" fill="#0d0d0d" />
      <circle cx="12" cy="19" r="1" fill="#2b2b2b" />
    </svg>
  )
}

export function GamepadIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
      <path d="M5 11c-2 0-3 2-3 3.5S3 18 5 18h3l2-2h4l2 2h3c2 0 3-1.5 3-3.5S21 11 19 11H5z" fill="#161616" stroke="#2a2a2a" />
      <rect x="7" y="12.2" width="3.2" height="1" rx="0.5" fill="#2b2b2b" />
      <rect x="8.1" y="11.1" width="1" height="3.2" rx="0.5" fill="#2b2b2b" />
      <circle cx="16.8" cy="12.8" r="1.1" fill={ORANGE} />
      <circle cx="18.8" cy="14.8" r="1.1" fill="#9c9c9c" />
    </svg>
  )
}

