import styles from "./Home.module.css";

import TodoContainer from "../../components/TodoContainer/TodoContainer";
import { auth } from "../../services/authService";
import { useNavigate } from "react-router";

const Home = () => {
    const navigate = useNavigate();
    const handleLogout = async () => {
        try {
            auth.logout();
            navigate("/signup")
        } catch (err) {
            alert(err.response.message);
        }
    }
    return (
        <>
        <nav className={styles.nav}>
            <p>Hi Raman, welcome back</p>
            <button onClick={handleLogout} >Logout</button>
        </nav>
        <TodoContainer />
        </>
    )
}

export default Home;