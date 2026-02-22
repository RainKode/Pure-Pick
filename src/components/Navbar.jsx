import React from 'react'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <a href="#hero" className="navbar-logo">
          Pure Pick
        </a>
        <div className="navbar-links">
          <a href="#products">আমের জাত</a>
          <a href="#about">আমাদের গল্প</a>
          <a href="#why-us">কেন আমরা</a>
          <a href="#order" className="navbar-cta">অর্ডার করুন</a>
        </div>
      </div>
    </nav>
  )
}
