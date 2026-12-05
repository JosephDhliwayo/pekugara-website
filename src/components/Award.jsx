const FACTS = [
  { label: 'Award',     value: 'Zimbabwe ICT Excellence Awards 2026' },
  { label: 'Category',  value: 'Upcoming Mobile App (Local Development)' },
  { label: 'Placing',   value: '1st Runner Up' },
  { label: 'Awarded by', value: 'Ministry of ICT, Postal & Courier Services' },
  { label: 'Date',      value: '4 December 2026' },
]

export default function Award() {
  return (
    <section id="award" className="award">
      <div className="award-inner">
        <div className="award-photo reveal-left">
          <img
            src="/award-certificate.jpg"
            alt="Certificate of Excellence awarded to Pekugara, 1st Runner Up, Upcoming Mobile App (Local Development), Zimbabwe ICT Excellence Awards, 4 December 2026"
            width="1400" height="1050"
            loading="lazy"
          />
          <div className="award-photo-glow" aria-hidden="true" />
        </div>

        <div className="award-content reveal-right">
          <p className="eyebrow">Award-winning app</p>
          <h2>Recognised at the Zimbabwe ICT Excellence Awards</h2>
          <p>
            Pekugara was named <strong>1st Runner Up</strong> for{' '}
            <strong>Upcoming Mobile App (Local Development)</strong> at the 2026
            Zimbabwe ICT Excellence Awards, presented by the Ministry of ICT,
            Postal &amp; Courier Services.
          </p>
          <p>
            It recognises a Zimbabwean-built app solving a Zimbabwean problem:
            helping renters find a safe, verified place to stay.
          </p>

          <dl className="award-facts">
            {FACTS.map(f => (
              <div key={f.label} className="award-fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
