import React, { useState } from 'react'
import { ShoppingCart, Star, Leaf, Beef, Plus, Check } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function MenuCard({ item }) {
  const { state, dispatch, showToast } = useCart()
  const [added, setAdded] = useState(false)

  const cartItem = state.items.find(i => i.id === item.id)
  const qty = cartItem ? cartItem.qty : 0

  const handleAdd = () => {
    dispatch({ type: 'ADD_ITEM', item })
    setAdded(true)
    showToast('Added to Cart!')
    setTimeout(() => setAdded(false), 1200)
  }

  const handleInc = () => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: qty + 1 })
  const handleDec = () => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: qty - 1 })

  return (
    <div className="bg-white rounded-3xl shadow-card card-hover overflow-hidden flex flex-col group">
      {/* Image */}
      <div className="relative overflow-hidden h-48 sm:h-52 bg-coffee-100">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Veg/Non-veg indicator */}
        <div className="absolute top-3 left-3">
          {item.isVeg ? (
            <div className="bg-green-50 border-2 border-green-600 rounded-md p-1" title="Vegetarian">
              <div className="w-3 h-3 bg-green-600 rounded-full" />
            </div>
          ) : (
            <div className="bg-red-50 border-2 border-red-600 rounded-md p-1" title="Non-vegetarian">
              <div className="w-3 h-3 bg-red-600 rounded-full" />
            </div>
          )}
        </div>

        {/* Badge */}
        {item.badge && (
          <div className="absolute top-3 right-3 bg-brand-orange text-white text-[10px] font-heading font-bold px-2.5 py-1 rounded-full shadow-md">
            {item.badge}
          </div>
        )}

        {/* Price pill */}
        <div className="absolute bottom-3 right-3 bg-brand-brown/90 backdrop-blur-sm text-cream font-heading font-black text-sm px-3 py-1.5 rounded-xl shadow-md">
          ₹{item.price}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <h3 className="font-heading font-black text-brand-brown text-base leading-tight mb-1 group-hover:text-brand-orange transition-colors">
          {item.name}
        </h3>
        <p className="text-coffee-700 text-sm font-body leading-snug mb-3 flex-1 line-clamp-2">
          {item.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(item.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-300'}
              />
            ))}
          </div>
          <span className="text-xs font-body text-coffee-600 font-medium">
            {item.rating} ({item.reviews})
          </span>
        </div>

        {/* Add to Cart */}
        {qty === 0 ? (
          <button
            onClick={handleAdd}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl font-heading font-bold text-sm transition-all duration-200 btn-pulse ${
              added
                ? 'bg-green-500 text-white scale-95'
                : 'bg-brand-orange hover:bg-orange-600 text-white hover:scale-105'
            } shadow-md hover:shadow-lg`}
          >
            {added ? (
              <>
                <Check size={16} />
                Added!
              </>
            ) : (
              <>
                <Plus size={16} />
                Add to Cart
              </>
            )}
          </button>
        ) : (
          <div className="flex items-center justify-between bg-brand-brown rounded-2xl overflow-hidden shadow-md">
            <button
              onClick={handleDec}
              className="text-cream hover:text-brand-orange w-10 h-10 flex items-center justify-center font-heading font-black text-lg transition-colors"
            >
              −
            </button>
            <span className="text-cream font-heading font-bold text-sm">{qty}</span>
            <button
              onClick={handleInc}
              className="text-cream hover:text-brand-orange w-10 h-10 flex items-center justify-center font-heading font-black text-lg transition-colors"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
