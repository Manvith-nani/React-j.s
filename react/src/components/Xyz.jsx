import React from 'react'
import Xyz from './Xyz'
const Abcd = ({b}) => {
  return (
    <div>
      hello i am from abcd
      <h1>{b}</h1>
      <Xyz c= {b} />
    </div>
  )
}

export default Abcd