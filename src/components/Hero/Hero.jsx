import React from 'react'
import Grocery from '../../assets/grocery.png'
import Button from '../Button/Button'

const Hero = () => {
  return (
    <section className="w-full">
      <div className="min-h-screen max-w-[1400px] mx-auto px-10 flex flex-col md:flex-row items-center md:pt-24 pt-36">
        
        {/* Hero content */}
        <div className="flex-1 text-center md:text-left">
          <span className="bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full">
            Export Best Quality...
          </span> 

          <h1 className="md:text-7xl md:leading-[5rem] text-5xl leading-[3.5rem] font-bold mt-4"> 
            Tasty Organic <span className="text-orange-500">Fruits</span> & <span className="text-orange-500">Veggies</span> <br/> In Our City
          </h1>

          <p className="text-zinc-600 md:text-lg text-md max-w-[530px] mt-5 mb-10 mx-auto md:mx-0">
            Bred for a high content of beneficial substances. Our products are all fresh and healthy.
          </p>

          <Button content="Shop Now"/>
        </div>

        {/* Hero image */}
        <div className="flex-1 mt-10 md:mt-0">
          <img src={Grocery} alt="Fresh grocery" className="w-full h-auto" />
        </div>
      </div>
    </section>
  )
}

export default Hero
