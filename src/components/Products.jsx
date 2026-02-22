import React from 'react'

const mangoes = [
  {
    name: 'হিমসাগর',
    origin: 'রাজশাহী',
    desc: 'বাংলাদেশের সবচেয়ে জনপ্রিয় আম। অসম্ভব মিষ্টি, আঁশহীন, সুগন্ধি। একবার খেলে সারা বছর মনে থাকে।',
    weight: '৩-৫ কেজি বক্স',
    season: 'মে - জুন',
    oldPrice: '৮৫০',
    price: '৭২০',
    badge: 'সবচেয়ে জনপ্রিয়',
    image: '/হিমসাগর.webp'
  },
  {
    name: 'ল্যাংড়া',
    origin: 'চাঁপাইনবাবগঞ্জ',
    desc: 'টক-মিষ্টির দারুণ ব্যালেন্স। আঁশহীন শাঁস, রসে টইটম্বুর। আমের আসল স্বাদ বুঝতে হলে ল্যাংড়া খেতে হবে।',
    weight: '৩-৫ কেজি বক্স',
    season: 'জুন - জুলাই',
    oldPrice: '৭৫০',
    price: '৬৫০',
    badge: 'বেস্ট সেলার',
    image: '/ল্যাংড়া.png'
  },
  {
    name: 'ফজলি',
    origin: 'রাজশাহী',
    desc: 'বড় সাইজ, মিষ্টি স্বাদ। জুস, স্মুদি বা এমনিতে কাটা আম — সবভাবেই চমৎকার। সিজনের শেষ আম।',
    weight: '৩-৫ কেজি বক্স',
    season: 'জুলাই - আগস্ট',
    oldPrice: '৬৫০',
    price: '৫৫০',
    badge: '',
    image: '/ফজলি.webp'
  },
  {
    name: 'গোপালভোগ',
    origin: 'রাজশাহী',
    desc: 'সিজনের প্রথম আম। ছোট কিন্তু দারুণ মিষ্টি ও সুগন্ধি। গোপালভোগ মানেই আমের সিজনের শুভ সূচনা।',
    weight: '২-৪ কেজি বক্স',
    season: 'মে - জুন',
    oldPrice: '৯০০',
    price: '৭৮০',
    badge: 'আর্লি সিজন',
    image: '/গোপালভোগ.png'
  },
  {
    name: 'আম্রপালি',
    origin: 'চাঁপাইনবাবগঞ্জ',
    desc: 'হাইব্রিড জাতের মধ্যে সেরা। খুব মিষ্টি, দেখতে সুন্দর। বাচ্চা থেকে বড় — সবার পছন্দ।',
    weight: '৩-৫ কেজি বক্স',
    season: 'জুন - জুলাই',
    oldPrice: '৭০০',
    price: '৬০০',
    badge: '',
    image: '/আম্রপালি.webp'
  },
  {
    name: 'ক্ষীরশাপাত',
    origin: 'রাজশাহী',
    desc: 'সাদাটে শাঁস, অনন্য স্বাদ। আসল আম-প্রেমীরা এই আমের খোঁজ রাখেন। পরিমাণে কম পাওয়া যায়।',
    weight: '২-৪ কেজি বক্স',
    season: 'জুন - জুলাই',
    oldPrice: '৯৫০',
    price: '৮২০',
    badge: 'প্রিমিয়াম',
    image: '/খিরসাপাত_আম.jpg'
  }
]

export default function Products() {
  return (
    <section className="products section-padding fade-in" id="products">
      <div className="container">
        <p className="section-badge-center">আমাদের আম</p>
        <h2 className="section-title">বাগান থেকে বাছাই করা ছয় জাতের খাঁটি আম</h2>
        <p className="section-subtitle">
          প্রতিটি আম হাতে বাছাই করা। গাছে পাকা, কেমিক্যাল মুক্ত।
        </p>
        <div className="products-grid">
          {mangoes.map((m, i) => (
            <div className="product-card" key={i}>
              <div className="product-img-wrapper">
                {m.badge && <span className="product-card-badge">{m.badge}</span>}
                <img src={m.image} alt={m.name} loading="lazy" />
              </div>
              <div className="product-info">
                <h3 className="product-name">{m.name}</h3>
                <p className="product-origin">{m.origin}</p>
                <p className="product-desc">{m.desc}</p>
                <div className="product-meta">
                  <div className="product-details">
                    <span>{m.weight}</span>
                    <span>{m.season}</span>
                  </div>
                  <div className="product-price">
                    <span className="old-price">৳{m.oldPrice}</span>
                    <span className="current-price">৳{m.price}<small>/কেজি</small></span>
                  </div>
                </div>
              </div>
              <a href="#order" className="product-card-cta">অর্ডার করুন</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
