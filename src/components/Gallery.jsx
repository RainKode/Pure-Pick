import React from 'react'

const images = [
  { src: '/হিমসাগর.webp', alt: 'হিমসাগর আম' },
  { src: '/ল্যাংড়া.png', alt: 'ল্যাংড়া আম' },
  { src: '/ফজলি.webp', alt: 'ফজলি আম' },
  { src: '/গোপালভোগ.png', alt: 'গোপালভোগ আম' },
  { src: '/আম্রপালি.webp', alt: 'আম্রপালি আম' },
  { src: '/খিরসাপাত_আম.jpg', alt: 'ক্ষীরশাপাত আম' },
]

export default function Gallery() {
  return (
    <section className="gallery fade-in" id="gallery">
      <div className="gallery-strip">
        {images.map((img, i) => (
          <div className="gallery-item" key={i}>
            <img src={img.src} alt={img.alt} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  )
}
