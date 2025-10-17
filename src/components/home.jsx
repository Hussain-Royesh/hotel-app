import React from "react";
import TodoListItems from "./TodoListItems";
import NewTodoForm from "./NewTodoForm";

export default function Home({ completed, incomplete }) {
  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "gray",
        borderRadius: "30px",
        color: "lightblue",
      }}
    >
      <h3>You have Completed</h3>
      <NewTodoForm />
      {completed.map((todo, index) => (
        <TodoListItems todo={todo} key={index} />
      ))}
      <h4>You have Incompleted</h4>
      {incomplete.map((todo, index) => (
        <TodoListItems todo={todo} key={index} />
      ))}
      <span>Keep an eye on the tasks</span>
    </div>
  );
}