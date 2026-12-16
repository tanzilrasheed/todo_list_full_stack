import { useState } from 'react';
import styles from './TodoItem.module.css';
import { todo } from '../../services/todoService';

const TodoItem = ({ task, isComplete:complete, id }) => {
    const [isComplete, setComplete] = useState(complete);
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
    return (
        <li className={styles.li}>
            <label htmlFor={`checkbox${id}`}>
                <input type="checkbox" checked={isComplete} id={`checkbox${id}`} onChange={handleCheckboxChange} />
                <span>
                    {task}
                </span>
            </label>
            <div>
                <button>Delete</button>
                <button>Edit</button>
            </div>
        </li>
    );
};

export default TodoItem;