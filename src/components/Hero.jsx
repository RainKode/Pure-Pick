import React from 'react'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-inner">
          <p className="hero-season-tag">আমের সিজন ২০২৬</p>
          <h1 className="hero-title">
            রাজশাহীর খাঁটি আম,<br />
            <span className="highlight">সরাসরি বাগান থেকে আপনার ঘরে</span>
          </h1>
          <p className="hero-desc">
            কার্বাইড নেই, কেমিক্যাল নেই — শুধু গাছে পেকে আসা আসল আম।
            রাজশাহী আর চাঁপাইনবাবগঞ্জের বাগান থেকে বাছাই করে পাঠানো হয়।
          </p>

          <div className="hero-offer">
            <strong>যেকোনো ৫ কেজি অর্ডারে ফ্রি ডেলিভারি ও ১০% ছাড়</strong>
          </div>

          <div className="hero-actions">
            <a href="#order" className="cta-btn">এখনই অর্ডার করুন</a>
            <a href="#products" className="cta-btn-outline">আমের জাত দেখুন</a>
          </div>

          <div className="hero-trust">
            <span>৫০,০০০+ পরিবারের ভরসা</span>
            <span className="dot"></span>
            <span>সারাদেশে ডেলিভারি</span>
            <span className="dot"></span>
            <span>টাকা ফেরতের নিশ্চয়তা</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/হিমসাগর.webp"
            alt="তাজা বাংলাদেশী আম"
          />
        </div>
      </div>
    </section>
  )
}
