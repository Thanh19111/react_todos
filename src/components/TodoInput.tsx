import {useState} from "react"

interface TodoInputProps{
    onAdd: (text: string) => void;
}

function TodoInput({onAdd}: TodoInputProps){
    const [input, setInput] = useState("");
    const handleAdd = () => {
        if(input.trim() ===  "") return;
        onAdd(input);
        setInput("")
    };

    return (
        <>
        <input value={input}
        onChange={(e) => setInput(e.target.value)} placeholder="Add a task"></input>
        <button onClick={handleAdd}></button>
        </>
    );
}

export default TodoInput