import React, { useState, useMemo } from 'react'

const mangoOptions = [
  { name: 'হিমসাগর', price: 720 },
  { name: 'ল্যাংড়া', price: 650 },
  { name: 'ফজলি', price: 550 },
  { name: 'গোপালভোগ', price: 780 },
  { name: 'আম্রপালি', price: 600 },
  { name: 'ক্ষীরশাপাত', price: 820 },
]

const districts = [
  'ঢাকা', 'চট্টগ্রাম', 'রাজশাহী', 'খুলনা', 'সিলেট', 'বরিশাল',
  'রংপুর', 'ময়মনসিংহ', 'কুমিল্লা', 'গাজীপুর', 'নারায়ণগঞ্জ'
]

export default function OrderForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    district: 'ঢাকা',
    mango: 'হিমসাগর',
    quantity: 5,
    note: ''
  })

  const selectedMango = mangoOptions.find(m => m.name === formData.mango)

  const subtotal = useMemo(() => {
    return (selectedMango?.price || 0) * formData.quantity
  }, [selectedMango, formData.quantity])

  const deliveryCharge = formData.quantity >= 5 ? 0 : 150
  const discount = formData.quantity >= 5 ? Math.round(subtotal * 0.1) : 0
  const total = subtotal - discount + deliveryCharge

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? Math.max(1, parseInt(value) || 1) : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const message = `*Pure Pick — নতুন অর্ডার*%0A%0A` +
      `নাম: ${formData.name}%0A` +
      `ফোন: ${formData.phone}%0A` +
      `ঠিকানা: ${formData.address}, ${formData.district}%0A%0A` +
      `আম: ${formData.mango}%0A` +
      `পরিমাণ: ${formData.quantity} কেজি%0A` +
      `মোট: ৳${total}%0A` +
      `${formData.note ? `নোট: ${formData.note}` : ''}`

    window.open(`https://wa.me/8801XXXXXXXXX?text=${message}`, '_blank')
  }

  return (
    <section className="order section-padding fade-in" id="order">
      <div className="container">
        <div className="order-offer-banner">
          যেকোনো ৫ কেজি বা তার বেশি অর্ডারে ফ্রি ডেলিভারি ও ১০% ছাড়
        </div>

        <div className="order-wrapper">
          <h2>আপনার আম অর্ডার করুন</h2>
          <p className="order-sub">
            ফর্মটি পূরণ করুন। আমরা দ্রুত কনফার্ম করব। ক্যাশ অন ডেলিভারি।
          </p>

          {/* Product Selection Table */}
          <div className="order-product-table">
            <h4>আমের জাত নির্বাচন</h4>
            <table>
              <thead>
                <tr>
                  <th>আম</th>
                  <th>দাম (কেজি)</th>
                  <th>পরিমাণ</th>
                  <th>মোট</th>
                </tr>
              </thead>
              <tbody>
                {mangoOptions.map((m, i) => (
                  <tr
                    key={i}
                    className={formData.mango === m.name ? 'selected' : ''}
                    onClick={() => setFormData(prev => ({ ...prev, mango: m.name }))}
                  >
                    <td>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="mango-select"
                          checked={formData.mango === m.name}
                          onChange={() => setFormData(prev => ({ ...prev, mango: m.name }))}
                        />
                        {m.name}
                      </label>
                    </td>
                    <td>৳{m.price}</td>
                    <td>
                      {formData.mango === m.name ? (
                        <input
                          type="number"
                          className="qty-input"
                          min="1"
                          max="100"
                          value={formData.quantity}
                          onChange={handleChange}
                          name="quantity"
                          onClick={(e) => e.stopPropagation()}
                        />
                      ) : (
                        <span className="qty-dash">—</span>
                      )}
                    </td>
                    <td>
                      {formData.mango === m.name
                        ? `৳${(m.price * formData.quantity).toLocaleString()}`
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form onSubmit={handleSubmit}>
            <h4 className="form-section-title">আপনার তথ্য</h4>
            <div className="form-row">
              <div className="form-group">
                <label>নাম</label>
                <input
                  type="text"
                  name="name"
                  placeholder="আপনার পুরো নাম"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>মোবাইল নম্বর</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="০১XXXXXXXXX"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>জেলা</label>
                <select name="district" value={formData.district} onChange={handleChange}>
                  {districts.map((d, i) => (
                    <option key={i} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>সম্পূর্ণ ঠিকানা</label>
                <input
                  type="text"
                  name="address"
                  placeholder="বাসা, রোড, এলাকা"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>বিশেষ নির্দেশনা (ঐচ্ছিক)</label>
              <textarea
                name="note"
                rows="2"
                placeholder="কিছু বলার থাকলে লিখুন..."
                value={formData.note}
                onChange={handleChange}
              />
            </div>

            {/* Summary */}
            <div className="order-summary">
              <div className="order-summary-line">
                <span>{formData.mango} × {formData.quantity} কেজি</span>
                <span>৳{subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="order-summary-line discount">
                  <span>ছাড় (১০%)</span>
                  <span>−৳{discount.toLocaleString()}</span>
                </div>
              )}
              <div className="order-summary-line">
                <span>ডেলিভারি</span>
                <span>{deliveryCharge === 0 ? 'ফ্রি' : `৳${deliveryCharge}`}</span>
              </div>
              <div className="order-summary-total">
                <span>সর্বমোট</span>
                <span>৳{total.toLocaleString()}</span>
              </div>
            </div>

            <button type="submit" className="cta-btn order-submit">
              অর্ডার কনফার্ম করুন — ৳{total.toLocaleString()}
            </button>

            <p className="order-trust-text">
              ক্যাশ অন ডেলিভারি · টাকা ফেরতের গ্যারান্টি · নিরাপদ
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
