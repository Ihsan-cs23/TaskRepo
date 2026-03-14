import React from 'react'

const Product = ({ data }) => {

  return (
    <div className='Product-container'>
      <h1>Name: {data.name}</h1>
      <h2>Price: ${data.price.toFixed(2)}</h2>
      <h3>color :{data.color} <span> Ram: {data.ram}</span> {data.storage && <span>Storage: {data.storage}</span>} {data.processor && <span>Processor: {data.processor}</span>}</h3>


    </div>
  )
}

export default Product
