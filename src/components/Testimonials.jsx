import React from 'react'

const reviews = [
  {
    text: 'গত দুই বছর ধরে Pure Pick থেকে হিমসাগর নিচ্ছি। বাজারের আমের সাথে তুলনাই চলে না। পরিবারের সবাই এখন অন্য কোথাও থেকে আম কিনতেই চায় না।',
    name: 'আবদুর রহমান',
    location: 'মিরপুর, ঢাকা',
    initial: 'আ'
  },
  {
    text: 'অনলাইনে আম কিনতে ভরসা পাচ্ছিলাম না। কিন্তু Pure Pick-এর প্যাকেজিং দেখে বুঝলাম এরা সিরিয়াস। একটাও আম নষ্ট ছিল না। এবারও অর্ডার দেব।',
    name: 'ফাতেমা খাতুন',
    location: 'চট্টগ্রাম',
    initial: 'ফা'
  },
  {
    text: 'ল্যাংড়া আম নিয়ে দেখলাম সত্যিই গাছপাকা। রসে টইটম্বুর, গন্ধটা ঘরে ছড়িয়ে গেল। এরকম আম অনেকদিন পর পেলাম।',
    name: 'কামরুল হাসান',
    location: 'সিলেট',
    initial: 'ক'
  }
]

export default function Testimonials() {
  return (
    <section className="testimonials section-padding fade-in" id="testimonials">
      <div className="container">
        <p className="section-badge-center">গ্রাহকদের কথা</p>
        <h2 className="section-title">আমাদের গ্রাহকরা কী বলছেন</h2>
        <div className="testimonials-grid">
          {reviews.map((r, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"{r.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{r.initial}</div>
                <div>
                  <div className="testimonial-name">{r.name}</div>
                  <div className="testimonial-location">{r.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
