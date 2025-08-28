import React from 'react'
import Course from './component/Course'
import Totalsum from './component/Totalsum'

export default function App() {
  const course =[ {
    id:1,
    name: 'Half stack application development',
    parts:[
      {
      name: 'Fundamentals of React',
      exercises: 10,
      id: 1
      },
      {
        name: 'Using props to pass data',
        exercises: 7,
        id: 2
      },
      {
        name: 'State of a component',
        exercises: 14,
        id: 3
      },
      {
        name: 'Redux',
        exercises: 11,
        id: 4
      }

    ]
  },
  {
    name: 'Node.js',
    id: 2,
    parts: [
      {
        name: 'Routing',
        exercises: 3,
        id: 1
      },
      {
        name: 'Middleware',
        exercises: 3,
        id:2
      }

    ]
  }
]





  return (
    <div>
      <h1>
        {course[0].name}
      </h1>
      {course[0].parts.map(part =>
        <Course key={part.id} part={part}/>
      )}
      <p><strong>
        Total of <Totalsum parts={course[0].parts}/> exercises
      </strong>
      </p>
      <div>
        {course[1].parts.map(part =>
          <Course key={part.id} part={part}/>
        )}
      </div>
      <div>
        <strong>
          Total of <Totalsum parts={course[1].parts}/> exercises
        </strong>
      </div>
    </div>
  )
}
