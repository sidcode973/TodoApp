import { todo } from "../../../backend/db";


export function Todos({todos}) {
    return (
        <div>
            <h1>{todos.title}</h1>
            <h2>{todos.description}</h2>
            <button>{todo.completed == true ? "completed" : "Mark As Complete"}</button>
        </div>
    )
}