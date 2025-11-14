import React, { useContext } from "react";
import { UrlapContext } from "../contexts/UrlapContext";

export default function TodoItem({ teendo }) {
    return (
        <li className="list-group-item">
            <h5>{teendo.todo}</h5>
            <p className="mb-0">Határidő: {teendo.datum}</p>
            {teendo.kesz !== undefined && (
                <p className="mb-0">Elvégzett: {teendo.kesz ? 'Igen' : 'Nem'}</p>
            )}
        </li>
    )
}
