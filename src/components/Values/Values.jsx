import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import Basket from '../../assets/basket-full-vegetables.png'

const values = [
  {
    id: 1,
    title: 'Trust',
    para: 'It is a long established fact that a reader will be distracted by the readable.',
    icon: <FaHeart />
  },
  {
    id: 2,
    title: 'Always Fresh',
    para: 'It is a long established fact that a reader will be distracted by the readable.',
    icon: <FaLeaf />
  },
  {
    id: 3,
    title: 'Food Safety',
    para: 'It is a long established fact that a reader will be distracted by the readable.',
    icon: <FaShieldAlt />
  },
  {
    id: 4,
    title: '100% Organic',
    para: 'It is a long established fact that a reader will be distracted by the readable.',
    icon: <FaSeedling />
  },
]

const Values = () => {
  const leftValues = values.slice(0, 2).map(item => (
    <div key={item.id} className="flex items-center gap-4 mb-10">
      <span className="flex justify-center items-center text-white bg-gradient-to-b from-orange-400 to-orange-500 w-16 h-16 rounded-full text-2xl">
        {item.icon}
      </span>
      <div className="text-left">
        <h3 className="text-zinc-800 text-xl md:text-2xl font-bold">{item.title}</h3>
        <p className="text-zinc-600 text-sm md:text-base">{item.para}</p>
      </div>
    </div>
  ))

  const rightValues = values.slice(2).map(item => (
    <div key={item.id} className="flex items-center gap-4 mb-10">
      <span className="flex justify-center items-center text-white bg-gradient-to-b from-orange-400 to-orange-500 w-16 h-16 rounded-full text-2xl">
        {item.icon}
      </span>
      <div className="text-left">
        <h3 className="text-zinc-800 text-xl md:text-2xl font-bold">{item.title}</h3>
        <p className="text-zinc-600 text-sm md:text-base">{item.para}</p>
      </div>
    </div>
  ))

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20">
        <Heading highlight="Our" heading="Value" />

        {/* Layout */}
        <div className="flex flex-col md:flex-row items-center gap-16 mt-12">
          {/* Left */}
          <div className="w-full md:w-1/3">{leftValues}</div>

          {/* Center Image */}
          <div className="w-full md:w-1/3 flex justify-center">
            <img
              src={Basket}
              alt="Basket"
              className="max-w-[250px] md:max-w-[300px] w-full"
            />
          </div>

          {/* Right */}
          <div className="w-full md:w-1/3">{rightValues}</div>
        </div>
      </div>
    </section>
  )
}

export default Values
