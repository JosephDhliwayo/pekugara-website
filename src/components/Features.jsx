const SearchIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
)

const MapIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
  </svg>
)
const StarIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
)
const GiftIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/>
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
  </svg>
)
const LockIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
)

const VerifiedIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <polyline points="9 12 11 14 15 10"/>
  </svg>
)

const ChatIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    <line x1="9" y1="10" x2="15" y2="10"/><line x1="9" y1="14" x2="13" y2="14"/>
  </svg>
)

const BookingIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
    <polyline points="9 16 11 18 15 14"/>
  </svg>
)

const SafeIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <circle cx="12" cy="12" r="2" fill="#2dcc7a"/>
    <line x1="12" y1="9" x2="12" y2="10"/><line x1="12" y1="14" x2="12" y2="15"/>
  </svg>
)

const BellIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    <circle cx="18" cy="6" r="3" fill="#2dcc7a" stroke="none"/>
  </svg>
)

const AIIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="8" width="18" height="12" rx="2"/>
    <path d="M12 8V4"/><circle cx="12" cy="3" r="1" fill="#2dcc7a" stroke="none"/>
    <circle cx="8" cy="14" r="1.5" fill="#2dcc7a" stroke="none"/>
    <circle cx="16" cy="14" r="1.5" fill="#2dcc7a" stroke="none"/>
    <path d="M9 18h6"/>
  </svg>
)

const SharingIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dcc7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/>
    <path d="M2 21v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1"/>
    <path d="M15 15.5a4 4 0 0 1 4 4V21"/>
  </svg>
)

const FEATURES = [
  { Icon: SearchIcon,  title: 'Smart Search',       desc: 'Search by city, suburb or area and filter by Furnished, WiFi, Parking, Bills included or Ensuite. Find what you need in seconds.' },
  { Icon: MapIcon,     title: 'Live Map',           desc: 'Every listing pinned on a live map, updated in real time, so you can find places in the exact area you want to live.' },
  { Icon: AIIcon,      title: 'Siyakwamukela AI',   desc: 'Chat with our AI housing assistant to get personalised accommodation recommendations based on what you’re looking for.' },
  { Icon: VerifiedIcon,title: 'Verified Landlords', desc: "Every landlord goes through an identity verification process so you know who you're dealing with." },
  { Icon: ChatIcon,    title: 'Message or Call',    desc: 'Chat with landlords in the app or call them directly to ask questions and arrange a viewing.' },
  { Icon: SharingIcon, title: 'House & Room Sharing', desc: 'Already have a place? Post a sharing ad to split rent with a roommate, or browse ads from others looking to share.' },
  { Icon: BookingIcon, title: '30-Day Pass',        desc: 'One small payment ($2 for students, $3 for other renters) unlocks every address, chat, call and viewing request for 30 days. Pay with EcoCash right on your phone.' },
  { Icon: StarIcon,    title: 'Reviews & Ratings',  desc: 'Read honest ratings of properties and landlords from other renters, and leave your own.' },
  { Icon: GiftIcon,    title: 'Invite & Earn',      desc: 'Invite 5 friends who become active on Pekugara and get a free 30-day pass.' },
  { Icon: LockIcon,    title: 'Private Contacts',   desc: 'Phone numbers and exact addresses are only shown to renters with an active pass, which protects landlords from spam and unannounced visits.' },
  { Icon: SafeIcon,    title: 'Safe Community',     desc: 'Report and block abusive users. Our moderation team reviews all reports within 24 hours.' },
  { Icon: BellIcon,    title: 'Real-Time Alerts',   desc: 'Get instant push notifications when a landlord confirms your booking or sends you a message.' },
]

export default function Features() {
  return (
    <section id="features" className="features">
      <div className="section-inner">
        <div className="section-header reveal">
          <p className="eyebrow">Why Pekugara</p>
          <h2>Everything you need to find a home</h2>
          <p>Built specifically for Zimbabwean renters and landlords, with features that make finding accommodation fast and stress-free.</p>
        </div>
        <div className="features-grid">
          {FEATURES.map(({ Icon, title, desc }, i) => (
            <div key={title} className={`feature-card reveal delay-${(i % 3) + 1}`}>
              <div className="feature-icon"><Icon /></div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
