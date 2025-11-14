import { createContext } from "react";
import { useState } from "react";

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todoLista, setTodoLista] = useState([]);

  function todoHozzaad(adat) {
    setTodoLista([...todoLista, adat]);
  }

  return (
    <TodoContext.Provider value={{ todoLista, todoHozzaad }}>
      {children}
    </TodoContext.Provider>
  );
};
