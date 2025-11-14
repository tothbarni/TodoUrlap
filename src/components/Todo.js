import React, { useContext, useState } from "react";
import { UrlapContext } from "../contexts/UrlapContext";

// Mintaadat lista a contextben egyelőre nincs, ezért itt csináljuk
// De ki kellene tenni contextbe, ha több helyen használnánk
// Itt contextet is használunk a dátum és a feladat hozzáadásához

export const TodoList = () => {
  const [todos, setTodos] = useState([
    // Ideiglenes kezdeti lista példaként
    { id: 1, todo: "Vásárlás", datum: "2024-06-10", completed: false },
    { id: 2, todo: "Prezentáció", datum: "2024-05-01", completed: true },
    { id: 3, todo: "Kutyasétáltatás", datum: "2024-07-24", completed: false },
  ]);

  const { urlapAdat } = useContext(UrlapContext);

  // hozzáadás
  React.useEffect(() => {
    if (urlapAdat && urlapAdat.todo && urlapAdat.datum) {
      if (!todos.some(t => t.todo === urlapAdat.todo && t.datum === urlapAdat.datum)) {
        setTodos((prev) => [
          ...prev,
          { 
            id: Date.now(), 
            todo: urlapAdat.todo, 
            datum: urlapAdat.datum, 
            completed: false 
          }
        ]);
      }
    }
  // csak az urlapAdat aktuális változására fusson  
  // eslint-disable-next-line
  }, [urlapAdat.todo, urlapAdat.datum]);

  // törlés
  const handleDelete = (id) => {
    setTodos((prev) => prev.filter(t => t.id !== id));
  };

  // kész állapot váltás
  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // határidő ellenőrzése
  const isExpired = (datum) => {
    const today = new Date();
    const due = new Date(datum);
    return due < today.setHours(0,0,0,0);
  };

  if (todos.length === 0) {
    return <div>Nincs teendő.</div>;
  }

  return (
    <div>
      <ul className="list-group">
        {todos.map(t => (
          <li
            key={t.id}
            className="list-group-item d-flex align-items-center justify-content-between"
            style={{
              backgroundColor: isExpired(t.datum) && !t.completed ? "#ffb3b3" : t.completed ? "#d4edda" : "",
              textDecoration: t.completed ? "line-through" : "none"
            }}
          >
            <div>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => handleToggle(t.id)}
                className="form-check-input me-2"
              />
              {t.todo} <small className="text-muted">({t.datum})</small>
            </div>
            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t.id)}>Törlés</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const Todo = () => {
    return (
        <div>
            <h1>Todo</h1>
        </div>
    );
};