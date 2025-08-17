import React from 'react'
import { useState } from 'react'
import Statistics from './component/statistics';
import Display from './component/Display';

export default function App() {
  const [good, setGood] = useState(0);
  const [bad, setBad] = useState(0);
  const [neutral, setNeutral] = useState(0);
 
  const handleGoodBtn = ()=>{
    setGood(good +1)
    console.log(good)
  }
  const handleBadBtn = () => {
   //score ++

   setBad(bad +1)
  }
  const handleNeutralBtn = () => {
   // score ++

    setNeutral(neutral +1)
  }

  const handleSum =
    good + bad + neutral;

  const Average = (good - bad) / handleSum;

  const positive = (good / handleSum) * 100;

  console.log(Average)


  return (
    <div>
     <h1>
      GIVE FEEDBACK SYSTEM
     </h1>
     <br />
     <button
     onClick={handleGoodBtn}>
      Good
     </button>
     <button
     onClick={handleNeutralBtn}>
      Neutral
     </button>
     <button
     onClick={handleBadBtn}>
      Bad
     </button>
    <br />
    <h3>
      STATISTICS
    </h3>
    <br />
    <div>
        {handleSum == 0 ? <Display/> :
      <Statistics
      good = {good}
      bad = {bad}
      neutral = {neutral} 
      all = {handleSum}
      average = {Average}
      positive = {positive}
      />}
    </div>

    </div>
  )
}