import React from 'react'
import "./Text-comp.css"

export default function Textcomp({children}) {
  return (
    <div className='rectangle-object'>
            <div className='inner'>
            <div className='box'></div>
            <p>{children}</p>
            </div>
          </div>
  )
}
