import React from 'react'
import './Button.css'

function Button({text}) {
  return (
    <div className='btn'>
        <button>{text}</button>
    </div>
  )
}

export default Button