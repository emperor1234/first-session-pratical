import React from 'react'

export default function FilterList(props) {

  return (
    <div>
    <input
    value={props.value}
    onChange={props.onchange} />
    </div>
  )
}
