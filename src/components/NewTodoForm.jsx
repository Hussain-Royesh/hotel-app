import React from 'react'   

import { useState } from 'react'

const NewTodoForm = ({createNewTask}) => {

    const [taskinput, setInput] = useState('')
  return (
    <div>
    

    <input style={{padding:'10px', borderRadius:'10px',backgroundColor:'white', border:"3px solid yellow",color:"black"}} type="text" placeholder='Enter you Task Here'
    value={taskinput}
    onChange={e => setInput(e.target.value)}
    />

    <button onClick={()=>{createNewTask(taskinput) 
    setInput('')}}>Create Task</button>    
    </div>
  )
}

export default NewTodoForm
