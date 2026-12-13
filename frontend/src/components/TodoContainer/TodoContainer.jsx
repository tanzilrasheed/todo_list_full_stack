import TodoItem from '../TodoItem/TodoItem';
import styles from './TodoContainer.module.css'

const TodoContainer = () => {
    return (
        <div className={styles.todoContainer}>
            <h1>Todo List</h1>
            <ul>
                <TodoItem />
                <TodoItem />
                <TodoItem />
            </ul>
        </div>
    )
}

export default TodoContainer;