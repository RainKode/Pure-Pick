import React from 'react'

export default function Promise() {
  return (
    <section className="promise section-padding fade-in">
      <div className="container">
        <div className="promise-inner">
          <img
            src="https://images.unsplash.com/photo-1622921491193-345c3402be4a?w=700&h=400&fit=crop"
            alt="আমের গুণগত মান"
            className="promise-image"
          />
          <div className="promise-content">
            <h2>কোনো ঝুঁকি নেই</h2>
            <p>
              আম হাতে পেয়ে দেখুন। রং, গন্ধ, স্বাদ — কোনোটাই পছন্দ না হলে
              জানাবেন। কোনো প্রশ্ন ছাড়াই পুরো টাকা ফেরত দেওয়া হবে।
            </p>
            <p>
              আমরা জানি অনলাইনে আম কেনা সহজ সিদ্ধান্ত না। তাই এই
              গ্যারান্টি — আপনি সন্তুষ্ট না হলে আমরাও সন্তুষ্ট না।
            </p>
            <div className="promise-points">
              <span>১০০% টাকা ফেরতের গ্যারান্টি</span>
              <span>সম্পূর্ণ প্রাকৃতিক ও নিরাপদ</span>
              <span>ফোনে যোগাযোগের সুবিধা</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
