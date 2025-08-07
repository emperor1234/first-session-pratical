import React from 'react'
import Header from './component/Header'
import Total from './component/Total'
import Content from './component/Content'


export default function App() {
  const course ='Half stack application'
  const part1 = 'Fundamental of React'
  const exercise1 = 10
  const part2 = 'Using props to pass data'
  const exercise2 = 7
  const part3 = 'state of a component'
  const exercise3 = 14

  return (
    <div>
      <h1>
        <Header Header= {course} />
      </h1>
      <div>
        <Content
        title1= {part1}
        Score1 = {exercise1}
        title2 = {part2}
        Score2 = {exercise2}
        title3 = {part3}
        Score3 = {exercise3}

        
        />
      </div>
      <div>
        <Total Total={ `Number of exercise ${exercise1 + exercise2 + exercise3} `} />
      </div>

    </div>
  )
}
