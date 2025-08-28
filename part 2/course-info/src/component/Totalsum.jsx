import React from 'react'

export default function Totalsum({parts}) {

 const summ = parts.reduce((sum, value) => {
        return sum + value.exercises;
    }, 0);
  return (
    <>
          {summ}
    </>
           
       
  )
}
