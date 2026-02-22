import React from 'react'

const reasons = [
  {
    title: 'কেমিক্যাল মুক্ত, গাছে পাকা',
    desc: 'কার্বাইড বা ফরমালিনের ধারেকাছেও যাই না। গাছে পুরোপুরি পেকে গেলে তবেই তোলা হয়।'
  },
  {
    title: 'সরাসরি বাগান থেকে',
    desc: 'মাঝখানে কোনো দালাল বা বিচৌলি নেই। তাই দামও যৌক্তিক, মানও নিশ্চিত।'
  },
  {
    title: '২৪-৪৮ ঘণ্টায় ডেলিভারি',
    desc: 'ফোম-নেট দিয়ে মোড়ানো, শক্ত কার্টনে প্যাক। ঢাকায় একই দিনে পৌঁছে যায়।'
  },
  {
    title: 'টাকা ফেরতের গ্যারান্টি',
    desc: 'আম পেয়ে সন্তুষ্ট না হলে জানাবেন। কোনো প্রশ্ন ছাড়াই পুরো টাকা ফেরত।'
  },
  {
    title: 'প্রিমিয়াম প্যাকেজিং',
    desc: 'প্রতিটি আম আলাদা ফোম-নেটে মোড়ানো। শক্ত কার্টনে প্যাক — পরিবহনে ক্ষতি হয় না।'
  },
  {
    title: 'গিফট বক্স সার্ভিস',
    desc: 'প্রিয়জনকে আমের উপহার পাঠান। সুন্দর প্যাকেজিং-এ মেসেজ কার্ড সহ।'
  }
]

export default function WhyUs() {
  return (
    <section className="why-us section-padding fade-in" id="why-us">
      <div className="container">
        <p className="section-badge-center">কেন Pure Pick</p>
        <h2 className="section-title">কেন হাজারো পরিবার আমাদের থেকে আম কেনে</h2>
        <div className="why-us-grid">
          {reasons.map((r, i) => (
            <div className="why-us-item" key={i}>
              <span className="why-us-check">✓</span>
              <div className="why-us-text">
                <h4>{r.title}</h4>
                <p>{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
