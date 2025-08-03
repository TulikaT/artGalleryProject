import React from 'react';
import './Card.css';

function Card({img,heading,price}) {
  return (
    <div className='card'>
        <img src={img}/>
        <div className='detail'>
        <h3>{heading}</h3>
        <h5>{price}</h5>
        <button>View</button>
        </div>
    </div>
  )
}

export default Card