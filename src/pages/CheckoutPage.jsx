import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { coupons } from '../data/menuData'
import {
  User, Phone, Mail, MapPin, CreditCard, Smartphone,
  Banknote, ChevronRight, AlertCircle, Check, Package, Truck
} from 'lucide-react'

const paymentMethods = [
  { id: 'upi',  label: 'UPI',               icon: Smartphone, desc: 'Google Pay, PhonePe, Paytm…' },
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard, desc: 'Visa, Mastercard, Amex'      },
  { id: 'cod',  label: 'Cash on Delivery',   icon: Banknote,   desc: 'Pay when it arrives'         },
]

function FieldError({ msg }) {
  return msg ? (
    <p className="flex items-center gap-1 text-red-500 text-xs font-body mt-1">
      <AlertCircle size={12} /> {msg}
    </p>
  ) : null
}

export default function CheckoutPage() {
  const { state, dispatch, subtotal, delivery, tax, discount, total } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '', phone: '', email: '',
    address: '', city: '', pincode: '',
    deliveryType: 'delivery',
    payment: 'upi',
    coupon: state.coupon?.code || '',
  })

  const [errors, setErrors] = useState({})
  const [couponMsg, setCouponMsg] = useState(
    state.coupon ? `✓ ${state.coupon.desc}` : ''
  )
  const [submitted, setSubmitted] = useState(false)

  const set = (field, val) => {
    setForm(f => ({ ...f, [field]: val }))
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required.'
    if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone = 'Enter a valid 10-digit phone number.'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email.'
    if (form.deliveryType === 'delivery') {
      if (!form.address.trim()) e.address = 'Address is required.'
      if (!form.city.trim())    e.city    = 'City is required.'
      if (!form.pincode.match(/^\d{6}$/)) e.pincode = 'Enter a valid 6-digit pincode.'
    }
    return e
  }

  const applyCoupon = () => {
    const code = form.coupon.trim().toUpperCase()
    if (coupons[code]) {
      dispatch({ type: 'SET_COUPON', coupon: { ...coupons[code], code } })
      setCouponMsg(`✓ ${coupons[code].desc}`)
    } else {
      dispatch({ type: 'REMOVE_COUPON' })
      setCouponMsg('✗ Invalid coupon code.')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSubmitted(true)
    dispatch({ type: 'CLEAR_CART' })
  }

  if (state.items.length === 0 && !submitted) {
    return (
      <main className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="font-heading font-black text-brand-brown text-2xl mb-2">Your cart is empty</h2>
          <p className="text-coffee-600 font-body mb-6">Add some delicious items before checking out.</p>
          <button
            onClick={() => navigate('/menu')}
            className="bg-brand-orange text-white px-6 py-3 rounded-2xl font-heading font-bold text-sm hover:bg-orange-600 transition-all btn-pulse"
          >
            Go to Menu
          </button>
        </div>
      </main>
    )
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-card-hover p-10 max-w-md w-full text-center animate-bounce-in">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <Check size={40} className="text-green-500" />
          </div>
          <h2 className="font-heading font-black text-brand-brown text-3xl mb-2">Order Placed! 🎉</h2>
          <p className="text-coffee-700 font-body mb-2">
            Thank you, <strong>{form.name}</strong>! Your delicious order is being prepared.
          </p>
          <p className="text-coffee-500 font-body text-sm mb-6">
            Confirmation sent to <strong>{form.email}</strong>
          </p>
          <div className="bg-cream rounded-2xl p-4 mb-6 text-left space-y-1 text-sm font-body text-coffee-700">
            <div className="flex justify-between"><span>Order Total</span><span className="font-heading font-bold text-brand-brown">₹{total}</span></div>
            <div className="flex justify-between"><span>Payment</span><span className="capitalize">{form.payment === 'upi' ? 'UPI' : form.payment === 'card' ? 'Card' : 'Cash on Delivery'}</span></div>
            {form.deliveryType === 'delivery' && (
              <div className="flex justify-between"><span>Delivery to</span><span className="text-right max-w-[55%]">{form.city}</span></div>
            )}
          </div>
          <div className="flex items-center justify-center gap-2 text-coffee-500 text-sm font-body mb-6">
            <Truck size={16} />
            Estimated delivery: 25–40 minutes
          </div>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-brand-orange hover:bg-orange-600 text-white py-3.5 rounded-2xl font-heading font-bold transition-all btn-pulse"
          >
            Back to Home
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-cream py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl font-heading font-black text-brand-brown mb-2">Checkout</h1>
        <p className="text-coffee-600 font-body mb-8">Complete your order below</p>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact */}
              <div className="bg-white rounded-3xl p-6 shadow-card">
                <h2 className="font-heading font-black text-brand-brown text-lg mb-4 flex items-center gap-2">
                  <User size={18} className="text-brand-orange" /> Contact Details
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-heading font-bold text-coffee-700 mb-1.5 uppercase tracking-wide">Full Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => set('name', e.target.value)}
                      className={`w-full border-2 ${errors.name ? 'border-red-400' : 'border-coffee-200'} focus:border-brand-orange rounded-2xl px-4 py-3 font-body text-sm text-brand-brown outline-none transition-colors`}
                      placeholder="Rahul Sharma"
                    />
                    <FieldError msg={errors.name} />
                  </div>
                  <div>
                    <label className="block text-xs font-heading font-bold text-coffee-700 mb-1.5 uppercase tracking-wide">Phone Number *</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => set('phone', e.target.value)}
                      className={`w-full border-2 ${errors.phone ? 'border-red-400' : 'border-coffee-200'} focus:border-brand-orange rounded-2xl px-4 py-3 font-body text-sm text-brand-brown outline-none transition-colors`}
                      placeholder="98765 43210"
                      maxLength={10}
                    />
                    <FieldError msg={errors.phone} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-heading font-bold text-coffee-700 mb-1.5 uppercase tracking-wide">Email Address *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => set('email', e.target.value)}
                      className={`w-full border-2 ${errors.email ? 'border-red-400' : 'border-coffee-200'} focus:border-brand-orange rounded-2xl px-4 py-3 font-body text-sm text-brand-brown outline-none transition-colors`}
                      placeholder="rahul@example.com"
                    />
                    <FieldError msg={errors.email} />
                  </div>
                </div>
              </div>

              {/* Delivery type */}
              <div className="bg-white rounded-3xl p-6 shadow-card">
                <h2 className="font-heading font-black text-brand-brown text-lg mb-4 flex items-center gap-2">
                  <Truck size={18} className="text-brand-orange" /> Delivery Option
                </h2>
                <div className="grid sm:grid-cols-2 gap-3 mb-4">
                  {[
                    { id: 'delivery', label: 'Home Delivery', desc: delivery === 0 ? 'FREE' : `₹${delivery}` },
                    { id: 'pickup',   label: 'Store Pickup',  desc: 'Ready in 15 min' },
                  ].map(opt => (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        form.deliveryType === opt.id
                          ? 'border-brand-orange bg-brand-orange/5'
                          : 'border-coffee-200 hover:border-coffee-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryType"
                        value={opt.id}
                        checked={form.deliveryType === opt.id}
                        onChange={e => set('deliveryType', e.target.value)}
                        className="accent-brand-orange"
                      />
                      <div>
                        <div className="font-heading font-bold text-brand-brown text-sm">{opt.label}</div>
                        <div className="text-coffee-500 text-xs font-body">{opt.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>

                {form.deliveryType === 'delivery' && (
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-heading font-bold text-coffee-700 mb-1.5 uppercase tracking-wide">Address *</label>
                      <textarea
                        value={form.address}
                        onChange={e => set('address', e.target.value)}
                        rows={2}
                        className={`w-full border-2 ${errors.address ? 'border-red-400' : 'border-coffee-200'} focus:border-brand-orange rounded-2xl px-4 py-3 font-body text-sm text-brand-brown outline-none transition-colors resize-none`}
                        placeholder="House / Flat no., Street, Area"
                      />
                      <FieldError msg={errors.address} />
                    </div>
                    <div>
                      <label className="block text-xs font-heading font-bold text-coffee-700 mb-1.5 uppercase tracking-wide">City *</label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={e => set('city', e.target.value)}
                        className={`w-full border-2 ${errors.city ? 'border-red-400' : 'border-coffee-200'} focus:border-brand-orange rounded-2xl px-4 py-3 font-body text-sm text-brand-brown outline-none transition-colors`}
                        placeholder="Bangalore"
                      />
                      <FieldError msg={errors.city} />
                    </div>
                    <div>
                      <label className="block text-xs font-heading font-bold text-coffee-700 mb-1.5 uppercase tracking-wide">Pincode *</label>
                      <input
                        type="text"
                        value={form.pincode}
                        onChange={e => set('pincode', e.target.value)}
                        className={`w-full border-2 ${errors.pincode ? 'border-red-400' : 'border-coffee-200'} focus:border-brand-orange rounded-2xl px-4 py-3 font-body text-sm text-brand-brown outline-none transition-colors`}
                        placeholder="560034"
                        maxLength={6}
                      />
                      <FieldError msg={errors.pincode} />
                    </div>
                  </div>
                )}
              </div>

              {/* Payment */}
              <div className="bg-white rounded-3xl p-6 shadow-card">
                <h2 className="font-heading font-black text-brand-brown text-lg mb-4 flex items-center gap-2">
                  <CreditCard size={18} className="text-brand-orange" /> Payment Method
                </h2>
                <div className="space-y-3">
                  {paymentMethods.map(pm => (
                    <label
                      key={pm.id}
                      className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        form.payment === pm.id
                          ? 'border-brand-orange bg-brand-orange/5'
                          : 'border-coffee-200 hover:border-coffee-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={pm.id}
                        checked={form.payment === pm.id}
                        onChange={e => set('payment', e.target.value)}
                        className="accent-brand-orange"
                      />
                      <div className="w-9 h-9 bg-brand-orange/15 rounded-xl flex items-center justify-center flex-shrink-0">
                        <pm.icon size={18} className="text-brand-orange" />
                      </div>
                      <div>
                        <div className="font-heading font-bold text-brand-brown text-sm">{pm.label}</div>
                        <div className="text-coffee-500 text-xs font-body">{pm.desc}</div>
                      </div>
                      {form.payment === pm.id && (
                        <div className="ml-auto w-5 h-5 bg-brand-orange rounded-full flex items-center justify-center">
                          <Check size={12} className="text-white" />
                        </div>
                      )}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Order summary */}
            <div className="space-y-5">
              {/* Items summary */}
              <div className="bg-white rounded-3xl p-6 shadow-card">
                <h2 className="font-heading font-black text-brand-brown text-lg mb-4 flex items-center gap-2">
                  <Package size={18} className="text-brand-orange" /> Order Summary
                </h2>
                <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                  {state.items.map(item => (
                    <div key={item.id} className="flex gap-3 items-center">
                      <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-body text-sm text-brand-brown truncate">{item.name}</div>
                        <div className="text-coffee-500 text-xs font-body">×{item.qty}</div>
                      </div>
                      <div className="font-heading font-bold text-brand-brown text-sm flex-shrink-0">
                        ₹{item.price * item.qty}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Coupon */}
                <div className="mt-4 pt-4 border-t border-coffee-100">
                  <label className="block text-xs font-heading font-bold text-coffee-700 mb-1.5 uppercase tracking-wide">
                    Coupon Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={form.coupon}
                      onChange={e => { set('coupon', e.target.value.toUpperCase()); setCouponMsg('') }}
                      className="flex-1 border-2 border-coffee-200 focus:border-brand-orange rounded-xl px-3 py-2 text-xs font-body outline-none transition-colors"
                      placeholder="FIRST20"
                    />
                    <button
                      type="button"
                      onClick={applyCoupon}
                      className="bg-brand-orange text-white px-3 py-2 rounded-xl font-heading font-bold text-xs hover:bg-orange-600 transition-all btn-pulse"
                    >
                      Apply
                    </button>
                  </div>
                  {couponMsg && (
                    <p className={`text-xs font-body mt-1.5 ${couponMsg.startsWith('✓') ? 'text-green-600' : 'text-red-500'}`}>
                      {couponMsg}
                    </p>
                  )}
                </div>

                {/* Price breakdown */}
                <div className="mt-4 space-y-2 text-sm border-t border-coffee-100 pt-4">
                  <div className="flex justify-between text-coffee-700 font-body">
                    <span>Subtotal</span><span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-coffee-700 font-body">
                    <span>Delivery</span>
                    <span className={delivery === 0 ? 'text-green-600' : ''}>
                      {form.deliveryType === 'pickup' ? 'FREE (pickup)' : delivery === 0 ? 'FREE' : `₹${delivery}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-coffee-700 font-body">
                    <span>Tax (5%)</span><span>₹{tax}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 font-body">
                      <span>Discount</span><span>−₹{discount}</span>
                    </div>
                  )}
                  <div className="border-t border-coffee-200 pt-2 flex justify-between font-heading font-black text-brand-brown text-lg">
                    <span>Total</span>
                    <span>₹{form.deliveryType === 'pickup' ? total - delivery : total}</span>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-brand-orange hover:bg-orange-600 text-white py-4 rounded-2xl font-heading font-black text-lg transition-all btn-pulse shadow-xl hover:shadow-2xl hover:scale-105 group"
              >
                Place Order
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-center text-coffee-500 text-xs font-body">
                🔒 Secure checkout. Your details are protected.
              </p>
            </div>
          </div>
        </form>
      </div>
    </main>
  )
}
