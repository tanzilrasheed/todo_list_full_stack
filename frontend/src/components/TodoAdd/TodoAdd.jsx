import { useState } from 'react';
import styles from './TodoAdd.module.css';
import { todo } from '../../services/todoService';

const TodoAdd = ({todos, setTodos, user_id}) => {
    const [value, setValue] = useState("");
    const handleAdd = async () => {
        console.log(value)
        try {
            const response = await todo.addTodo(value);
            console.log(todos, value)
            setTodos([...todos, {completed: 0, id: response.data.id, task: value, user_id: user_id}])
        } catch(err) {}
    }
    return (
        <div className={styles.container} >
            <input 
                type="text" 
                placeholder='e.g do exercise' 
                value={value} 
                onChange={(e) => setValue(e.target.value)}
            />
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}

export default TodoAdd;