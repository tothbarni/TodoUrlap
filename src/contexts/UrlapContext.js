import { useState } from "react";
import { createContext } from "react";

export const UrlapContext = createContext("");

export const UrlapProvider = ({ children }) => {
  const [todoLista, setTodoLista] = useState([]);

  function listaba(adat){
    console.table(adat);
    setTodoLista([...todoLista, adat]);
  }

  return (
    <UrlapContext.Provider value={{ listaba, todoLista, setTodoLista }}>
      {children}
    </UrlapContext.Provider>
  );
};
