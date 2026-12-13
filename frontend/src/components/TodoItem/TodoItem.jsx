import styles from './TodoItem.module.css';

const TodoItem = ({ }) => {
    return (
        <li className={styles.li}>
            <div>
                <input type="checkbox" />
                <span>
                    do exercise
                </span>
            </div>
            <div>
                <button>Delete</button>
                <button>Edit</button>
            </div>
        </li>
    );
};

export default TodoItem;