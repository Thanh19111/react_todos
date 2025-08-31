import { useState } from 'react';
import './App.css'
import TodoInput from './components/toDoInput';
import TodoList from './components/TodoList';

export interface Todo{
  id: number;
  text: string;
  completed: boolean
}

function App() {

  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {id: Date.now(), text, completed : false}
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id:number) => {
    setTodos(
      todos.map((todo) => todo.id === id ? {...todo, completed: !todo.completed} : todo)
    )

    return (
      <div style={{ padding: "20px" }}>
        <h1>My Todo App</h1>
        <TodoInput onAdd={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} />
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Todo App</h1>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} />
    </div>
  )
}

export default App
