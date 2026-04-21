import { useTodos } from "../context/TodoContext"
import TodoItem from "./TodoItem";

export default function TodoList() {
    const { todos } = useTodos();

    return (
        <div id="list">
            {
                todos.map(todo => {
                    return <TodoItem key={todo.id} todo={todo} />
                })
            }
        </div>
    );
}