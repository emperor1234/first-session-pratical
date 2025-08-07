import React from 'react'
import Part1 from './Part1'
import Part2 from './Part2'
import Part3 from './Part3'

export default function Content(props) {
  return (
    <div>
      <Part1
        title1 = {props.title1} 
         exercise1 = {props.Score1}/>

      <Part2
        title2={props.title2}
        exercise2={props.Score2}
       />

      <Part3
        title3={props.title3}
        exercise3={props.Score3}
      />
    </div>
  )
}
