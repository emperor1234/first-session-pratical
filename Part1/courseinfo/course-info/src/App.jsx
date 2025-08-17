import React from 'react'
import Header from './component/Header'
import Total from './component/Total'
import Content from './component/Content'
import Apps from './component/examples'
import Refresh from './component/counter'

export default function App() {
  const course ={
    name: 'Half stack application',
    parts: [
      {
      name: 'Fundamentals of react',
      exercises: 10
      },
      {
      name: 'Using props to pass data',
      exercises: 7
      },
      {
      name: 'State of a component',
      exercises: 14
     }
    ]
  }
let counter = 1
  console.log(course.parts)


  return (
    <div>
      <h1>
        <Header Header= {course.name} />
      </h1>
      <div>
        <Content parts = {course.parts}/>
      </div>
      <div>
        <Total parts={course.parts} />
      </div>

      <div>
        <Apps />
      </div>

      <div>
        <Refresh />
      </div>

    </div>
  )
}