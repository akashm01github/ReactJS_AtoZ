import React, { useContext } from 'react'
import CartCard from '../components/CartCard'
import { Mystore } from '../context/MyContext'

const Cart = () => {

    const { cartItems } = useContext(Mystore);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Shopping Cart <span className="text-gray-400 text-lg">({cartItems.length} items)</span>
      </h2>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Items list */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {cartItems.length === 0 ? (
            <p className="text-gray-500 text-center py-12">Your cart is empty.</p>
          ) : (
            cartItems.map((cartItem) => (
              <CartCard key={cartItem.id} cartItem={cartItem} />
            ))
          )}
        </div>

        {/* Order summary */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm h-fit">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600 mb-4">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between font-bold text-gray-900 border-t pt-4">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="w-full mt-5 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-medium transition-colors">
            Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart