import React, { useContext } from "react";
import TodoItem from "./TodoItem";
import { TodoContext } from "../contexts/TodoContext";

export default function Todo() {
  const {todoLista} = useContext(TodoContext)
  console.log(todoLista)
  return (
    <div>
      <h1>Teendők</h1>
      <ul className="list-group">
        {
          todoLista.map((elem, index) => {
            return (
              <TodoItem key={index} teendo={elem} index={index}/>
            )
          })
        }

      </ul>
    </div>
  )
}