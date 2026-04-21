import './App.css';
import TodoFooter from './components/TodoFooter';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { TodoProvider } from './context/TodoContext';

function App() {
  return (
    <TodoProvider>
      <div className="App">

        <TodoForm />
        <TodoList />
        <TodoFooter />
        
      </div>
    </TodoProvider>
  );
}

export default App;
