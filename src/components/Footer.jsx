import React from 'react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>Pure Pick</h3>
            <p>বাংলাদেশের সেরা খাঁটি আম, সরাসরি বাগান থেকে আপনার ঘরে।</p>
          </div>
          <div className="footer-contact">
            <p>ফোন: ০১XXXXXXXXX</p>
            <p>ইমেইল: info@purepick.com.bd</p>
            <p>রাজশাহী, বাংলাদেশ</p>
          </div>
        </div>
        <div className="footer-bottom">
          © {year} Pure Pick. সর্বস্বত্ব সংরক্ষিত।
        </div>
      </div>
    </footer>
  )
}
