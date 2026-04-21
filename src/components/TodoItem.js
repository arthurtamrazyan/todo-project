import { useTodos } from "../context/TodoContext"

export default function TodoItem({ todo }) {
    const { dispatch } = useTodos();

    return (
        <div id="item">
            <label>
                <input
                    type="checkbox"
                    checked={todo.isCompleted}
                    onChange={(e) => {
                        dispatch({
                            type: "UPDATE",
                            id: todo.id,
                            todo: {...todo, isCompleted: e.target.checked}
                        })
                    }}
                />
                {todo.text}
            </label>

            <button onClick={() => {
                dispatch({
                    type: "DELETE",
                    id: todo.id
                })
            }}>x</button>
        </div>
    );
}