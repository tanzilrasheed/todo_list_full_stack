import styles from './TodoAdd.module.css';

const TodoAdd = () => {
    return (
        <div className={styles.container} >
            <input type="text" placeholder='e.g do exercise' />
            <button>Add</button>
        </div>
    )
}

export default TodoAdd;