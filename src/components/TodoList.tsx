import type { Todo } from "../App";
import TodoItem from "./TodoItem";

interface TodoListProps {
    todos: Todo[];
    onToggle: (id: number) => void
}

function TodoList({todos, onToggle}: TodoListProps){
    return (
        <ul>
            {
                todos.map((todo) => (
                    <TodoItem key={todo.id} todo={todo} onToggle={onToggle} /> 
                ))
            }
        </ul>
    )
}

export default TodoList