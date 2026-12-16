import { useState } from 'react';
import styles from './TodoItem.module.css';
import { todo } from '../../services/todoService';

const TodoItem = ({ task, isComplete:complete, id }) => {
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

    return (
        <li className={styles.li}>
            <label htmlFor={`checkbox${id}`}>
                <input type="checkbox" checked={isComplete} id={`checkbox${id}`} onChange={handleCheckboxChange} />
                <span>
                    {todoTask}
                </span>
            </label>
            <div>
                <button>Delete</button>
                <button onClick={handleEdit}>Edit</button>
            </div>
        </li>
    );
};

export default TodoItem;