import styles from "./Home.module.css";

import TodoContainer from "../../components/TodoContainer/TodoContainer";

const Home = () => {
    return (
        <>
        <nav className={styles.nav}>
            <p>Hi Raman, welcome back</p>
            <button>Logout</button>
        </nav>
        <TodoContainer />
        </>
    )
}

export default Home;