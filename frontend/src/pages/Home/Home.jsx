import styles from "./Home.module.css";

import TodoContainer from "../../components/TodoContainer/TodoContainer";
import { auth } from "../../services/authService";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";

const Home = () => {
    const [isLoading, setLoading] = useState(true);
    const [userObj, setUserObj] = useState({});
    const navigate = useNavigate();
    const handleLogout = async () => {
        try {
            auth.logout();
            navigate("/signup")
        } catch (err) {
            alert(err.response.message);
        }
    }

    useEffect(() => {
        (async () => {
            try {
                const res = await auth.getCurrentUser()
                setUserObj(res.data.user);
                setLoading(false)
            } catch(err) {
                if (err.status === 401) {
                    navigate("/signup");
                }
            }
        })();
    }, [])

    if (isLoading) {
        return "Loading..."
    }


    return (
        <>
        <nav className={styles.nav}>
            <p>Hi {userObj.name}, welcome back</p>
            <button onClick={handleLogout} >Logout</button>
        </nav>
        <TodoContainer user_id={userObj.id} />
        </>
    )
}

export default Home;