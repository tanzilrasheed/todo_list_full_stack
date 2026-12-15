import TodoAdd from '../TodoAdd/TodoAdd';
import TodoItem from '../TodoItem/TodoItem';
import styles from './TodoContainer.module.css'

const TodoContainer = () => {
    return (
        <div className={styles.todoContainer}>
            <h1>Todo List</h1>
            <TodoAdd />
            <ul>
                <TodoItem />
                <TodoItem />
                <TodoItem />
            </ul>
        </div>
    )
}

export default TodoContainer;