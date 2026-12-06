import React, { useContext } from 'react'
import { Mystore } from '../context/MyContext';

const CartCard = ({ cartItem }) => {
  const {incrementQuantity, decrementQuantity, removeCart} = useContext(Mystore);
  
  const {id, title, image, price, category, description, rating } = cartItem


  return (
    <div className="flex flex-col sm:flex-row gap-4 bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      {/* Product image */}
      <div className="w-full sm:w-32 h-32 shrink-0 flex items-center justify-center bg-gray-50 rounded-lg p-2">
        <img src={image} alt={title} className="max-h-full max-w-full object-contain" />
      </div>

      {/* Product info */}
      <div className="flex flex-col flex-1 justify-between">
        <div>
          <span className="text-xs uppercase tracking-wide text-indigo-600 font-medium">
            {category}
          </span>
          <h3 className="text-base font-semibold text-gray-900 line-clamp-2">{title}</h3>
          <p className="text-sm text-gray-500 line-clamp-2 mt-1">{description}</p>

          <div className="flex items-center gap-1 mt-2 text-sm text-gray-600">
            <span className="text-yellow-500">★</span>
            <span className="font-medium">{rating?.rate}</span>
            <span className="text-gray-400">({rating?.count} reviews)</span>
          </div>
        </div>

        {/* Quantity + remove */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
            <button onClick={()=>decrementQuantity(id)} className="px-3 py-1 text-lg text-gray-700 hover:bg-gray-100">−</button>
            <span className="px-4 py-1 text-sm font-medium border-x border-gray-300">{cartItem.quantity}</span>
            <button onClick={()=>incrementQuantity(id)} className="px-3 py-1 text-lg text-gray-700 hover:bg-gray-100">+</button>
          </div>

          <button onClick={()=>removeCart(id)} className="text-sm text-red-500 hover:text-red-700 font-medium">
            Remove
          </button>
        </div>
      </div>

      {/* Price */}
      <div className="sm:text-right flex sm:flex-col justify-between items-center sm:items-end">
        <p className="text-lg font-bold text-gray-900">${price.toFixed(2)}</p>
      </div>
    </div>
  )
}

export default CartCard