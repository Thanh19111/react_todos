import type { Todo } from "../App";

interface TodoItemProps{
    todo: Todo;
    onToggle: (id: number) => void
}

function TodoItem({todo, onToggle}: TodoItemProps){
    return (
        <li style={{
            textDecoration: todo.completed ? "line-through": "none",
            cursor: "pointer"
        }} onClick={() => onToggle(todo.id)}>{todo.text}</li>
    );
}

export default TodoItem;