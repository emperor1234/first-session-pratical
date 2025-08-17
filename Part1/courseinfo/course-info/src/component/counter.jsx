import React from 'react'
import {useState} from 'react'


const Magic = ()=>{
    const [clicks, setClicks]= useState({left: 0, right: 0 })

    const handleLeftClick =()=>{
        const newClicks ={
            left: clicks.left +1,
            right: clicks.right
        }
        setClicks(newClicks)
    }

    const handleRightClick =()=>{
        const newClicks ={
            left: clicks.left,
            right : clicks.right +1
        }
        setClicks(newClicks)
    }
    const handleReset =()=>{
        const newClicks ={
            left: clicks.left =0,
            right: clicks.right = 0
        }
        setClicks(newClicks)
    }

    return(
        <div>
            {clicks.left}
            <br />
            <button onClick={handleLeftClick}>
                Left
            </button>
            <br />
            {clicks.right}
            <br />
            <button onClick={handleRightClick}>
                Right
            </button>
            <br />

            <br/>
            <button onClick={handleReset}>
                Reset
            </button>

        </div>
    )
}














const Refresh = ()=>{
    const [counter, setCounter] = useState(0)

const handleClick = ()=>{
    setCounter(counter +1)
    console.log('clicked')
}
const handleReset = ()=>{
    setCounter(0)
    console.log('Reset')
}

console.log('rendering...', counter)

 return (
    <div>
         <p>{counter}</p>
         <button onClick={handleClick}>
            Plus
         </button>
        <div>
            <button onClick={handleReset}>
                Reset
            </button>
        </div>

        <br />
        <br/>
        <Magic />
    </div>
 )
}

export default Refresh;
