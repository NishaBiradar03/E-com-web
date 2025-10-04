import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import Button from '../Button/Button'

const Cards = ({ image, name, price }) => {
  return (
    <div className="bg-zinc-100 p-5 rounded-xl shadow hover:shadow-lg transition-shadow duration-300">
      
      {/* Card icons */}
      <div className="flex justify-between items-center mb-4">
        <button className="text-2xl text-zinc-400 hover:text-red-500 transition-colors">
          <FaHeart />
        </button>
        <button className="bg-gradient-to-b from-orange-400 to-orange-500 
          text-white text-xl w-11 h-11 flex justify-center items-center rounded-lg hover:scale-105 transition-transform">
          <FaPlus />
        </button>
      </div>

      {/* Card image */}
      <div className="w-full h-48 flex items-center justify-center mb-5">
        <img 
          src={image} 
          alt={name} 
          className="max-h-full object-contain" 
        />
      </div>

      {/* Card content */}
      <div className="text-center">
        <h3 className="text-xl font-semibold">{name}</h3>
        <p className="text-2xl font-bold mt-3 mb-4 text-orange-500">${price.toFixed(2)}</p>
        <Button contents="Shop Now" />
      </div>
    </div>
  )
}

export default Cards
