import { useState } from 'react';
import styles from './TodoAdd.module.css';

const TodoAdd = () => {
    const [value, setValue] = useState("");
    return (
        <div className={styles.container} >
            <input 
                type="text" 
                placeholder='e.g do exercise' 
                value={value} 
                onChange={(e) => setValue(e.target.value)}
            />
            <button>Add</button>
        </div>
    )
}

export default TodoAdd;