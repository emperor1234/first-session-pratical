import React from 'react'

export default function Form(props) {
  return (
    <div>

         <form onSubmit={props.submit}>
                <div>                  name: <input 
                  value={props.name}
                  onChange={props.handleName}
                  />
                </div>
                <br/>
                <div>
                  Number: <input
                    value={props.number}
                    onChange={props.handleNum}
                    type='tel' />
                </div>
                <br />
                <div>
                  <button type='submit'>add</button>
                </div>
              </form>

    </div>
  )
}
