import React from 'react'
import Part1 from './Part1'
import Part2 from './Part2'
import Part3 from './Part3'

export default function Content(props) {
  return (
    <div>
      <Part1
        title1 = {props.parts[0].name} 
        exercise1={props.parts[0].exercises}/>

      <Part2
        title2={props.parts[1].name}
        exercise2={props.parts[1].exercises}
       />

      <Part3
        title3={props.parts[2].name}
        exercise3={props.parts[2].exercises}
      />
    </div>
  )
}


//title1= {parts[0].name}
    //    Score1 = {parts[0].exercises}
    //    title2 = {parts[1].name}
      //  Score2 = {parts[1].exercises}
        //title3 = {parts[2].name}
        //Score3 = {parts[2].exercises}