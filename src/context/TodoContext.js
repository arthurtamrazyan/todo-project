import { createContext, useContext, useReducer } from "react";

const TodoContext = createContext();

function todoReducer(state, action) {
    switch (action.type) {
        case "ADD":
            if(!action.text.trim()) return state;
            return [
                {
                    id: crypto.randomUUID(),
                    text: action.text,
                    isCompleted: false
                },
                ...state
            ];
        case "UPDATE":
            return state.map(todo => todo.id === action.id ? action.todo : todo);
        case "DELETE":
            return state.filter(todo => todo.id !== action.id);
        case "CLEAR_COMPLETED":
            return state.filter(todo => !todo.isCompleted);
        default:
            return state;
    };
}

export function TodoProvider({ children }) {
    const [todos, dispatch] = useReducer(todoReducer, []);

    return (
        <TodoContext.Provider value={{ todos, dispatch }} >
            { children }
        </TodoContext.Provider>
    );
}

export function useTodos() {
    return useContext(TodoContext);
}