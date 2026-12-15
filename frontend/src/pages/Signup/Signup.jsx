import { useEffect, useRef } from "react";

import FormField from "../../components/FormField";
import styles from "./Signup.module.css"
import { useNavigate } from "react-router";
import { auth } from "../../services/authService";

const Signup = () => {
    const navigate = useNavigate()
    const nameRef = useRef("");
    const usernameRef = useRef("");
    const passwordRef = useRef("");

    useEffect(() => {
        (async () => {
            try {
                await auth.getCurrentUser();
                navigate("/");
            } catch(err) {}
        })()
    }, [])

    async function handleSubmit(e) {
        e.preventDefault()  
        try {
            await auth.signup(nameRef.current, usernameRef.current, passwordRef.current)
            navigate("/")
        } catch(err) {
            alert(err.response.data.error);
        }
    }
    return (
        <>
        <div className={styles.container} >
            <h1>Sign-Up</h1>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()} >
                <FormField fieldName="Name" valueRef={nameRef} inputType="text" />
                <FormField fieldName="Username" valueRef={usernameRef} inputType="text" />
                <FormField fieldName="Password" valueRef={passwordRef} inputType="password" />
                <a onClick={(e) => {
                    e.preventDefault()
                    navigate('/login')
                }}>Already have an account? Login here.</a>
                <button onClick={handleSubmit}>Sign Up</button>
            </form>
        </div>
        </>
    )
}

export default Signup;