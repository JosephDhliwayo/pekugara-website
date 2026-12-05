const FOUNDERS = [
  { name: 'Joseph Dhliwayo',            role: 'Founder & Lead Developer' },
  { name: 'Tedmore Dhliwayo',           role: 'Co-Founder' },
  { name: 'Samantha Ndinatsei Mufunda', role: 'Co-Founder' },
]

const initials = name => {
  const parts = name.split(' ')
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function Founders() {
  return (
    <section id="team" className="founders">
      <div className="section-header reveal">
        <p className="eyebrow">The team</p>
        <h2>Meet the founders</h2>
        <p>The people building Pekugara in Zimbabwe, for Zimbabwe.</p>
      </div>

      <div className="founders-grid">
        {FOUNDERS.map((f, i) => (
          <div key={f.name} className="founder-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
            <div className="founder-avatar" aria-hidden="true">{initials(f.name)}</div>
            <h3 className="founder-name">{f.name}</h3>
            <p className="founder-role">{f.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
