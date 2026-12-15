import { useEffect, useRef } from "react";

import FormField from "../../components/FormField";
import styles from "./Login.module.css"
import { useNavigate } from "react-router";
import { auth } from "../../services/authService";

const Login = () => {
    const navigate = useNavigate()
    const usernameRef = useRef("");
    const passwordRef = useRef("");

    useEffect(() => {
        (async () => {
            try {
                await auth.getCurrentUser()
                navigate("/")
            } catch(err) {}
        })()
    }, [])

    async function handleSubmit(e) {
        e.preventDefault()  
        try {
            await auth.login(usernameRef.current, passwordRef.current)
            navigate("/")
        } catch(err) {
            alert(err.response.data.error);
        }
    }

    return (
        <>
        <div className={styles.container} >
            <h1>Log-in</h1>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()} >
                <FormField fieldName="Username" valueRef={usernameRef} inputType="text" />
                <FormField fieldName="Password" valueRef={passwordRef} inputType="password" />
                <a onClick={(e) => {
                    e.preventDefault()
                    navigate('/login')
                }}>Don't have an account? Sign up here.</a>
                <button onClick={handleSubmit}>Log in</button>
            </form>
        </div>
        </>
    )
}

export default Login;