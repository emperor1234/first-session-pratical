import React from 'react'
import { useState } from 'react'
import Names from './component/Names'
import form from './component/form'
import FilterList from './component/filterList'
import Form from './component/form'

export default function App() {
  const [person, setPerson]= useState([])

  const [newName, setNewName] = useState('')
  const [number, setNumber]= useState('')
  const [search, useSearch]= useState('')

  const addFilter =(e)=>{
    useSearch(e.target.value)
  }
  const filtered = person.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.number.includes(search)

  )
    const addName = (e)=>{
        e.preventDefault()
        console.log('button clicked', e.target)
      
        const Validate = person.some(name => name.name.toLowerCase()=== newName.toLowerCase())
        if (Validate) {
          alert(`${newName} is already added to phonebook`)
          //person.name.splice(newName.id)
          return
        }
        const nameObject={
          name: newName,
          number: number,
          id: String(person.length +1),
        }

        setPerson(person.concat(nameObject))
        setNewName('')
        setNumber('')
    }
    const handleNum = (e)=>{
      setNumber(e.target.value)
    }
    const handleName =(e)=>{
      console.log(e.target.value)
      setNewName(e.target.value)
      //setNumber(e.target.value)
    }
  return (
    <div>
      <h2>Phonebook</h2>
      <h4> Search for your phonebook</h4>
<br />
<FilterList 
      value= {search}
      onchange={addFilter}/>
<br />
<h5>
  YOUR SEARCH
</h5>
<br/>
<br/>
      <Form 
      //filter={search}
      //addFilter={addFilter}
      submit ={addName}
      name={newName}
      handleName={handleName}
      number={number}
      handleNum={handleNum}
      />
      <h2>Numbers</h2>
        <div>
        {filtered.map(name =>
          <Names key ={name.id} name={name.name} number={name.number}/>
         )}
        </div>

    </div>
  )
}
