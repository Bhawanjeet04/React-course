import React from 'react'

const User = (prop) => {
    console.log(prop)
  return (
    <div>
      <h1 style={{color:'white'}}>{prop.val}</h1>
    </div>
  )
}

export default User
