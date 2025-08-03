import React from 'react'
import './Image.css'

function Image({img}) {
  return (
    <div className='img'>
        <img src={img} alt="" />
    </div>
  )
}

export default Image