import React from 'react'
import './Nikey.css'

function Nikey() {
  return (
    <main className='nikey'>
      <div className='nikey-content'>
        <h1 className='heading'>YOUR FEET DESERVE THE BEST</h1>
        <p className='content'>
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES
        </p>

        <div className='shop-button'>
          <button>Shop Now</button>
          <button className='secondary-button'>Category</button>
        </div>

        <div className='shopping'>
          <p>Also Available On</p>
          <div className='brand-logo'>
            <img src="/img/flipkart.png" alt="flipkart-logo" />
            <img src="/img/amazon.png" alt="amazon-logo" />
          </div>
        </div>
      </div>

      <div>
        <img src="/img/shoe_image.png" alt="shoe" />
      </div>
    </main>
  )
}

export default Nikey
