import React, { useState, useContext } from "react";
import { TodoContext } from "../contexts/TodoContext";

export const Urlap = () => {
  const [urlapAdat, setUrlapAdat] = useState({ todo: "", datum: "2025-11-15" });
  const { todoHozzaad } = useContext(TodoContext);

  function mezoValt(event) {
    let kulcs = event.target.id;
    let ertek = event.target.value;
    /*const sv={...urlapAdat};
    sv[kulcs]=ertek;
    setUrlapAdat(...sv);*/
    setUrlapAdat({...urlapAdat, [kulcs]: ertek});
    /*console.log(urlapAdat);*/
}
function kuldes(event) {
    event.preventDefault();
    console.log(urlapAdat);
    todoHozzaad(urlapAdat);
}
  return (
    <div style={{ width: "50%", margin: "0 auto" }}>
      <form onSubmit={kuldes}>
        <div className="mb-3">
          <label htmlFor="todo" className="form-label">
            Teendő:
          </label>
          <input
            type="text"
            className="form-control"
            id="todo"
            aria-describedby="todoHelp"
            value={urlapAdat.todo}
            onChange={mezoValt}
          />
          <div id="todoHelp" className="form-text">
            Töltsd ki!
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="date" className="form-label">
            Dátum:
          </label>
          <input type="date" className="form-control" id="datum" value={urlapAdat.datum} onChange={mezoValt} />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Urlap;
