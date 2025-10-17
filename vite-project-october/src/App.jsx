import { useState } from 'react'

import './App.css'
import Home from '../../src/components/home'
import TodoListItems from '../../src/components/TodoListItems'


function App() {
  const [completedTodos, setCompletedTodos] = useState([
    { id: 1, text: 'Task 1 Completed' },
  ]);
  const [incompleteTodos, setIncompleteTodos] = useState([
    { id: 2, text: 'Task 2 Incomplete' },
  ]);

  return (

    <>
          <h2 style={{textAlign:"center", font:"family", color:'yellow', backgroundColor:"ActiveBorder"}}>my To DO App</h2>

          <Home completed={completedTodos} incomplete={incompleteTodos} />
          <TodoListItems todo={'Text'} completed={"its Completed"} incompelted={"not completed yet"}/>
        
    </>
  )

}

export default App;