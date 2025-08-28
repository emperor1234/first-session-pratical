import React from 'react'

export default function Course({part}) {
  return (
    <div>
    <p>
        {part.name} {part.exercises}
    </p>


    </div>
  )
}
