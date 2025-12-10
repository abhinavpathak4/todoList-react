import { useState, useEffect } from "react";

export default function Todo() {
    const [todoList, setTodoList] = useState([]);
    const [todoValue, setTodoValue] = useState("");

    /**
     * runs this function only once when the component mounts
     * and retrieves the saved todoList from localStorage
     */
    useEffect(() => {
        const savedTodos = JSON.parse(localStorage.getItem("todoList"));
        if (savedTodos) setTodoList(savedTodos);
    }, []);

    /**
     * runs this function every time the todoList state changes
     * and saves the current todoList to localStorage
     */
    // useEffect(() => {
    //     localStorage.setItem("todoList", JSON.stringify(todoList));
    // }, [todoList]);

    const handleInputChange = (e) => setTodoValue(e.target.value);

    const addTodo = () => {
        if (!todoValue.trim()) return;

        const newTodo = {
            id: todoList.length ? todoList[todoList.length - 1].id + 1 : 1,
            text: todoValue.trim(),
            done: false
        };

        setTodoList([...todoList, newTodo]);
        localStorage.setItem("todoList", JSON.stringify([...todoList, newTodo]));
        setTodoValue("");
    };

    const deleteTodo = (id) => {
        setTodoList(todoList.filter(item => item.id !== id));
        localStorage.setItem("todoList", JSON.stringify(todoList.filter(item => item.id !== id)));
    };

    const editTodo = (item) => {
        setTodoValue(item.text);
        deleteTodo(item.id);
    };

    const markAsDone = (index) => {
        setTodoList(todoList.map((item) => item.id === index ? { ...item, done: true } : item));
        localStorage.setItem("todoList", JSON.stringify(todoList.map((item) => item.id === index ? { ...item, done: true } : item)));
    }

    return (
        <>
            <h2>Todo List</h2>

            <input
                type="text"
                placeholder="Enter a task..."
                value={todoValue}
                onChange={handleInputChange}
                style={{ padding: "5px", marginRight: "10px" }}
            />

            <button onClick={addTodo}>Add Todo</button>

            <ul style={{ marginTop: "15px", listStyle: "none", padding: 0 }}>
                {todoList.map(item => (
                    <li
                        key={item.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            marginBottom: "8px"
                        }}
                    >
                        <span>{item.text}</span>
                        <button onClick={() => deleteTodo(item.id)}>Delete</button>
                        <button onClick={() => editTodo(item)}>Edit</button>
                        {!item.done
                            ? <button onClick={() => markAsDone(item.id)}>Mark As Done</button>
                            : <button disabled>Done ✔</button>
                        }                    </li>
                ))}
            </ul>
        </>
    );
}
