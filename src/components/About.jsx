import React from 'react'

export default function About() {
  return (
    <section className="about section-padding fade-in" id="about">
      <div className="container">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&h=450&fit=crop"
            alt="আমের বাগান"
          />
        </div>
        <div className="about-content">
          <p className="section-badge">আমাদের গল্প</p>
          <h2>শুধু একটা কথা — "খাঁটি আম পাওয়া এত কঠিন কেন?"</h2>
          <p>
            এই একটা প্রশ্ন থেকেই Pure Pick-এর শুরু। বাজারে কার্বাইদে
            পাকানো আম, ফরমালিন দেওয়া আম — এগুলো দেখতে দেখতে ক্লান্ত হয়ে
            গেছিলাম।
          </p>
          <p>
            তাই আমরা সোজা রাজশাহী আর চাঁপাইনবাবগঞ্জের বাগানে গেলাম।
            চাষীদের সাথে কথা বললাম। এখন প্রতি সিজনে ওদের বাগান থেকে
            সরাসরি আম তুলে, বিশেষ প্যাকেজিং-এ আপনাদের কাছে পাঠাই।
            মাঝখানে কোনো দালাল নেই।
          </p>
          <ul className="about-points">
            <li>বাগান থেকে সরাসরি — মধ্যস্বত্বভোগী নেই</li>
            <li>গাছে পেকে আসা আম — কার্বাইড বা কেমিক্যাল নেই</li>
            <li>ফোম-নেট ও শক্ত কার্টনে প্যাক করা হয়</li>
            <li>মান পছন্দ না হলে পুরো টাকা ফেরত</li>
          </ul>
          <a href="#order" className="cta-btn-outline">আরও জানুন</a>
        </div>
      </div>
    </section>
  )
}
