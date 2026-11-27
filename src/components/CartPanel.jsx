import React, { useState } from 'react'
import { X, Trash2, ShoppingCart, ArrowRight, Tag, AlertCircle, Truck, Gift } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { coupons } from '../data/menuData'
import { Link } from 'react-router-dom'

export default function CartPanel({ isOpen, onClose }) {
  const { state, dispatch, itemCount, subtotal, delivery, tax, discount, total } = useCart()
  const [couponInput, setCouponInput] = useState('')
  const [couponError, setCouponError] = useState('')
  const [couponSuccess, setCouponSuccess] = useState('')

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase()
    if (coupons[code]) {
      dispatch({ type: 'SET_COUPON', coupon: { ...coupons[code], code } })
      setCouponSuccess(`Coupon applied: ${coupons[code].desc}`)
      setCouponError('')
    } else {
      setCouponError('Invalid coupon code.')
      setCouponSuccess('')
    }
  }

  const removeCoupon = () => {
    dispatch({ type: 'REMOVE_COUPON' })
    setCouponInput('')
    setCouponError('')
    setCouponSuccess('')
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col transition-transform duration-350 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-coffee-100 bg-brand-brown">
          <div className="flex items-center gap-2.5">
            <ShoppingCart size={20} className="text-brand-orange" />
            <span className="font-heading font-black text-cream">Your Cart</span>
            {itemCount > 0 && (
              <span className="bg-brand-orange text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {itemCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-cream/70 hover:text-cream w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {state.items.length === 0 ? (
            /* Empty state */
            <div className="flex flex-col items-center justify-center h-full px-6 text-center py-16">
              <div className="w-24 h-24 bg-coffee-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingCart size={40} className="text-coffee-400" />
              </div>
              <h3 className="font-heading font-black text-brand-brown text-xl mb-2">
                Your cart is empty
              </h3>
              <p className="text-coffee-600 font-body text-sm mb-6">
                Add something delicious to get started!
              </p>
              <button
                onClick={onClose}
                className="bg-brand-orange hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-heading font-bold text-sm transition-all btn-pulse"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {state.items.map(item => (
                <div key={item.id} className="flex gap-3 bg-cream rounded-2xl p-3 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-heading font-bold text-brand-brown text-sm truncate">
                      {item.name}
                    </div>
                    <div className="text-brand-orange font-heading font-black text-sm">
                      ₹{item.price}
                    </div>
                  </div>
                  {/* Qty controls */}
                  <div className="flex items-center gap-1 bg-brand-brown rounded-xl overflow-hidden flex-shrink-0">
                    <button
                      onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty - 1 })}
                      className="text-cream hover:text-brand-orange w-7 h-7 flex items-center justify-center font-bold text-base transition-colors"
                    >
                      −
                    </button>
                    <span className="text-cream font-bold text-xs w-5 text-center">{item.qty}</span>
                    <button
                      onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty + 1 })}
                      className="text-cream hover:text-brand-orange w-7 h-7 flex items-center justify-center font-bold text-base transition-colors"
                    >
                      +
                    </button>
                  </div>
                  {/* Item total + remove */}
                  <div className="text-right flex-shrink-0">
                    <div className="font-heading font-black text-brand-brown text-sm">
                      ₹{item.price * item.qty}
                    </div>
                    <button
                      onClick={() => dispatch({ type: 'REMOVE_ITEM', id: item.id })}
                      className="text-coffee-400 hover:text-brand-red transition-colors mt-0.5"
                      aria-label="Remove item"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Delivery info */}
              {delivery === 0 ? (
                <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-2xl px-4 py-2.5">
                  <Truck size={16} className="text-green-600" />
                  <span className="text-green-700 text-xs font-body font-medium">
                    🎉 Free delivery on this order!
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2 bg-cream rounded-2xl px-4 py-2.5">
                  <Truck size={16} className="text-coffee-500" />
                  <span className="text-coffee-700 text-xs font-body">
                    Add ₹{500 - subtotal} more for free delivery
                  </span>
                </div>
              )}

              {/* Coupon */}
              {!state.coupon ? (
                <div className="bg-cream rounded-2xl p-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={e => { setCouponInput(e.target.value.toUpperCase()); setCouponError('') }}
                      placeholder="Enter coupon code"
                      className="flex-1 bg-white border border-coffee-200 rounded-xl px-3 py-2 text-xs font-body outline-none focus:border-brand-orange transition-colors"
                    />
                    <button
                      onClick={applyCoupon}
                      className="bg-brand-orange text-white px-4 py-2 rounded-xl font-heading font-bold text-xs transition-all hover:bg-orange-600 btn-pulse"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && (
                    <div className="flex items-center gap-1.5 mt-2">
                      <AlertCircle size={12} className="text-red-500" />
                      <span className="text-red-500 text-xs font-body">{couponError}</span>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1 mt-2">
                    {Object.entries(coupons).map(([code, c]) => (
                      <button
                        key={code}
                        onClick={() => { setCouponInput(code); setCouponError('') }}
                        className="bg-brand-orange/10 text-brand-orange text-[10px] font-heading font-bold px-2 py-1 rounded-lg hover:bg-brand-orange/20 transition-colors"
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-2xl px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <Gift size={16} className="text-green-600" />
                    <div>
                      <div className="text-green-700 font-heading font-bold text-xs">{state.coupon.code}</div>
                      <div className="text-green-600 text-[10px] font-body">{state.coupon.desc}</div>
                    </div>
                  </div>
                  <button onClick={removeCoupon} className="text-green-600 hover:text-red-500 transition-colors">
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer summary */}
        {state.items.length > 0 && (
          <div className="border-t border-coffee-100 p-4 space-y-2 bg-white">
            {/* Price breakdown */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-coffee-700 font-body">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-coffee-700 font-body">
                <span>Delivery</span>
                <span className={delivery === 0 ? 'text-green-600 font-medium' : ''}>
                  {delivery === 0 ? 'FREE' : `₹${delivery}`}
                </span>
              </div>
              <div className="flex justify-between text-coffee-700 font-body">
                <span>Taxes (5%)</span>
                <span>₹{tax}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600 font-body">
                  <span>Discount</span>
                  <span>−₹{discount}</span>
                </div>
              )}
              <div className="border-t border-coffee-200 pt-2 flex justify-between font-heading font-black text-brand-brown text-base">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              onClick={onClose}
              className="w-full flex items-center justify-center gap-2.5 bg-brand-orange hover:bg-orange-600 text-white py-3.5 rounded-2xl font-heading font-black text-base transition-all btn-pulse shadow-md hover:shadow-lg group"
            >
              Proceed to Checkout
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <button
              onClick={() => dispatch({ type: 'CLEAR_CART' })}
              className="w-full text-coffee-500 hover:text-brand-red text-xs font-body transition-colors py-1"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  )
}
