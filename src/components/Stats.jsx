import React from 'react'

const stats = [
  { number: '১০০%', label: 'অর্গানিক' },
  { number: '১০০%', label: 'কেমিক্যাল মুক্ত' },
  { number: '৯৮%', label: 'পজিটিভ রিভিউ' },
  { number: '৫০,০০০+', label: 'সন্তুষ্ট গ্রাহক' }
]

export default function Stats() {
  return (
    <section className="stats fade-in">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div className="stat-item" key={i}>
              <h3>{s.number}</h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
