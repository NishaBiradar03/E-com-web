import React, { useState } from 'react'
import Heading from '../Heading/Heading'
import products from '../ProductList/ProductList'
import Cards from '../Cards/Cards'
import { Link } from 'react-router-dom'

const Products = () => {
  const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'SeaFood']
  const [activeTab, setActiveTab] = useState('All')

  const filteredItems =
    activeTab === 'All'
      ? products
      : products.filter(item => item.category === activeTab)

  return (
    <section>
      <div className='max-w-[1400px] mx-auto px-10 py-20'>
        <Heading highlight="Our" heading="Products" />

        {/* Tabs */}
        <nav
          className='flex flex-wrap gap-3 justify-center mt-10'
          aria-label="Product Categories"
        >
          {categories.map(category => (
            <button
              key={category}
              className={`px-5 py-2 text-lg rounded-lg cursor-pointer
                ${
                  activeTab === category
                    ? 'bg-gradient-to-b from-orange-400 to-orange-500 text-white'
                    : 'bg-zinc-100'
                }`}
              onClick={() => setActiveTab(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        {/* Product Listing */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-9 mt-20'>
          {filteredItems.length > 0 ? (
            filteredItems.slice(0, 8).map(product => (
              <Cards
                key={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-zinc-600">
              No products found in this category.
            </p>
          )}
        </div>

        {/* View All button */}
        <div className='mt-16 mx-auto w-fit'>
          <Link
            to="/allproducts"
            className='bg-gradient-to-b from-orange-400 to-orange-500 
              text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 
              transition-all duration-300 cursor-pointer'
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Products
