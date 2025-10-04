import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgSeaFood from '../../assets/seafood-banner.jpg'

const SeaFood = () => {
  return (
    <CategoryPage 
      title="Meat & Seafood" 
      bgImage={BgSeaFood} 
      categories={['Meat', 'Seafood']} 
    />
  )
}

export default SeaFood
