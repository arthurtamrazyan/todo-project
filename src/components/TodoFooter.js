import { useTodos } from "../context/TodoContext"

export default function TodoFooter() {
    const { dispatch, todos } = useTodos();

    const completed = todos.filter(todo => todo.isCompleted).length;

    return (
        <div id="footer">
            <div>{completed} / {todos.length} Completed</div>
            <button onClick={() => {
                dispatch({
                    type: "CLEAR_COMPLETED"
                });
            }}>Clear completed</button>
        </div>
    );
}