import { useState } from 'react';
import styles from './TodoItem.module.css';
import { todo } from '../../services/todoService';

const TodoItem = ({ task, isComplete:complete, id, todos, setTodos }) => {
    const [isComplete, setComplete] = useState(complete);
    const [todoTask, setTodoTask] = useState(task);
    const handleCheckboxChange = () => {
        (async () => {
            try {
                await todo.completeTodo(id);
                setComplete(!isComplete);
            } catch(err) {
                alert("unable to mark complete, something went wrong");
            }
        })()
    }

    const handleEdit = async () => {
        const editedTask = prompt("edit here", todoTask);
        try {
            await todo.updateTodo(editedTask, id);
            setTodoTask(editedTask);
        } catch(err) {
            alert("something went wrong while editing")
        }
    }

    const handleDelete = async () => {
        try {
            await todo.deleteTodo(id)
            const updatedTodos = todos.filter((taskObj) => taskObj.id !== id)
            setTodos([...updatedTodos]);
        } catch(err) {
            alert("something went wrong while deleting");
        }
    }

    return (
        <li className={styles.li}>
            <label htmlFor={`checkbox${id}`}>
                <input type="checkbox" checked={isComplete} id={`checkbox${id}`} onChange={handleCheckboxChange} />
                <span>
                    {todoTask}
                </span>
            </label>
            <div>
                <button onClick={handleDelete}>Delete</button>
                <button onClick={handleEdit}>Edit</button>
            </div>
        </li>
    );
};

export default TodoItem;