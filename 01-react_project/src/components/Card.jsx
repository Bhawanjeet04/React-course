import React from 'react'

const Card = (props) => {
   return <div className='card '>
        <h1>{props.name},{props.age}</h1>
        <p>Lorem ipsum dolor sit amet consectetur.</p>
   </div>
}

export default Card
