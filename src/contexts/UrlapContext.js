import { useState } from "react";
import { createContext } from "react";

export const UrlapContext = createContext("");

export const UrlapProvider = ({ children }) => {
  const [urlapAdat, setUrlapAdat] = useState({ todo: "", datum: "2025-11-15" });

  function listaba(adat){
    console.table(adat);
  }

  return (
    <UrlapContext.Provider value={{ urlapAdat, setUrlapAdat, listaba }}>
      {children}
    </UrlapContext.Provider>
  );
};
