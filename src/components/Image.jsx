import React from 'react'
import './Image.css'

function Image({img}) {
  return (
    <div className='img'>
        <img src={img} alt="art" className="fade-in" />
    </div>
  )
}

export default Image