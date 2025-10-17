import React from 'react'

const TodoListItems = ({todo, onCompletedClicked, onDeletedClicked}) => {
  return (
    <div>
      <h1>Let's Develope a very simple TodoList</h1>
      <h4>{todo.text}</h4>
      {todo.iscomplted && <p>Completed</p>}
      {todo.incompleted        ? 
      <button onClick={()=> {onDeletedClicked}}> Delete Items</button>
      :
      <button onClick={()=>{onCompletedClicked}}> Mark is A Complete</button> }
    </div>
  )
}

export default TodoListItems
