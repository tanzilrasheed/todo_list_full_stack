import { useEffect, useState } from 'react';
import TodoAdd from '../TodoAdd/TodoAdd';
import TodoItem from '../TodoItem/TodoItem';
import styles from './TodoContainer.module.css'
import { todo } from '../../services/todoService';

const TodoContainer = ({ user_id }) => {
    const [isLoading, setLoading] = useState(false);
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        (async () => {
            try {
                const res = await todo.getTodos()
                setTodos(res.data.todos);
                setLoading(false);
            } catch(err) {
                setLoading(false);
                alert(err.response.data.error);
            }
        })()
    }, [])

    return (
        <div className={styles.todoContainer}>
            <h1>Todo List</h1>
            <TodoAdd todos={todos} setTodos={setTodos} user_id={user_id} />
            <ul>
                {isLoading ? (
                    "Loading ..."
                ): (
                    todos.length !== 0 ? (
                        todos.map((todoObj) => (
                            <TodoItem 
                                task={todoObj.task} 
                                isComplete={todoObj.completed} 
                                key={todoObj.id} 
                                id={todoObj.id}
                                todos={todos}
                                setTodos={setTodos}
                            />
                        ))
                    ): (
                        <div className={styles.emptyTodoDiv} >
                            There is no task to display currently, add new tasks.
                        </div>
                    )
                )}
            </ul>
        </div>
    )
}

export default TodoContainer;