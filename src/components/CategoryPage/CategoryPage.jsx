import React from 'react'
import products from '../ProductList/ProductList' // consider renaming to products.js
import Banner from '../Banner/Banner'
import Cards from '../Cards/Cards'

const CategoryPage = ({ title, bgImage, categories = ['All'] }) => {
  // Filter items
  const filteredItems = categories.includes('All')
    ? products
    : products.filter(item => categories.includes(item.category))

  return (
    <div>
      {/* Top Banner */}
      <Banner title={title} bgImage={bgImage} />

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 py-20 max-w-[1400px] mx-auto px-10">
        {filteredItems.map(product => (
          <Cards 
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </div>
  )
}

export default CategoryPage
