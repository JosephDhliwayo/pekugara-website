const RenterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
)

const LandlordIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
)

const RENTER_STEPS = [
  { num: '01', title: 'Create an account',     desc: 'Sign up as a renter in under a minute. Students add their university to get the $2 student price and campus-distance search.' },
  { num: '02', title: 'Search listings',        desc: 'Browse hundreds of verified properties with search, filters and the map.' },
  { num: '03', title: 'Get your 30-day pass',   desc: 'Pay $2 (students) or $3 with EcoCash, approved right on your phone. Unlocks addresses, messaging, calling and viewings for 30 days.' },
  { num: '04', title: 'Move in',                desc: 'Confirm your viewing, get accepted by the landlord, and move into your new home.' },
]
const LANDLORD_STEPS = [
  { num: '01', title: 'Create a landlord account', desc: 'Register as a landlord and get verified by our admin team.' },
  { num: '02', title: 'List your property',         desc: 'Add photos, amenities, price and location. Goes live after admin approval.' },
  { num: '03', title: 'Receive booking requests',   desc: 'Renters with an active pass message you, call you, or send a viewing request.' },
  { num: '04', title: 'Confirm your tenant',        desc: 'Review renter profiles, confirm the best match, and finalize the arrangement.' },
]

export default function HowItWorks() {
  return (
    <section id="how" className="how">
      <div className="section-inner">
        <div className="section-header reveal">
          <p className="eyebrow">Simple Process</p>
          <h2>How it works</h2>
        </div>
        <div className="how-cols">
          <div className="how-col reveal-left">
            <span className="col-badge"><RenterIcon /> For Renters</span>
            {RENTER_STEPS.map((s, i) => (
              <div key={s.num} className={`step reveal delay-${i + 1}`}>
                <span className="step-num">{s.num}</span>
                <div><h3>{s.title}</h3><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
          <div className="how-divider" />
          <div className="how-col reveal-right">
            <span className="col-badge"><LandlordIcon /> For Landlords</span>
            {LANDLORD_STEPS.map((s, i) => (
              <div key={s.num} className={`step reveal delay-${i + 1}`}>
                <span className="step-num">{s.num}</span>
                <div><h3>{s.title}</h3><p>{s.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
