import { useState } from "react";
import { useTodos } from "../context/TodoContext"

export default function TodoForm() {
    const { dispatch } = useTodos();
    const [text, setText] = useState("");

    const handleSubmit = e => {
        e.preventDefault();
        dispatch({
            type: "ADD",
            text: text
        });
        setText("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={text}
                placeholder="Add new todo..."
                onChange={(e) => {
                    setText(e.target.value)
                }}
            />
            <button>Add</button>
        </form>
    )
}