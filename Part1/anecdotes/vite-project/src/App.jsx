import React from 'react'
import { useState } from 'react'

export default function App() {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project make it later!',
    'The first 90 percent of the code account for the first 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice hard as writing the code in the first place. Therefore, if you write code as clevery as possible, you are, by definition, not smart enought to debug it.',
    'Programming with the extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is all to go well.'
  ]

  //const newVote = new Array(anecdotes.lenght).fill(0);

  const [ selected, setSelected] = useState(0)

  const [votes, setVotes] = useState(new Array(anecdotes.length).fill(0));

  const handleBtn = ()=>{
  
    const getRandom = Math.floor(Math.random()* anecdotes.length);
    // selectedArray = anecdotes[getRandom]
     
    setSelected(getRandom)
  }

  const voteFor =()=>{
     //const vote =[1, 4, 6 , 3];

     const copy =[...votes]
     copy[selected] +=1
    console.log(copy)
    setVotes(copy)
  }

  const maxVotes = Math.max(...votes);
  const mostVotedIndex = votes.indexOf(maxVotes);

  return (
    <div>
      <h1>
        Anecdote of the day
      </h1>
      <p>{anecdotes[selected]}</p>
      <p>has {votes[selected]} votes</p>
      <br />

      <button
      onClick={voteFor}>
        Vote
      </button>
      <button
      onClick={handleBtn}
      >
        next anecdotes
      </button>
      <br />
      <h2>
        Anecdote with most votes
      </h2>
      <p1>
          {anecdotes[mostVotedIndex]} has {votes[mostVotedIndex]} votes
      </p1>

    </div>
  )
}
