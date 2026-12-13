import { useState, useRef } from "react";

import FormField from "../../components/FormField";
import styles from "./Signup.module.css"

const Signup = () => {
    const nameRef = useRef("");
    const usernameRef = useRef("");
    const passwordRef = useRef("");
    return (
        <>
        <div className={styles.container} >
            <h1>Sign-Up</h1>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()} >
                <FormField fieldName="Name" valueRef={nameRef} inputType="text" />
                <FormField fieldName="Username" valueRef={usernameRef} inputType="text" />
                <FormField fieldName="Password" valueRef={passwordRef} inputType="password" />
                <a href="#">Already have an account? Login here.</a>
                <button>Sign Up</button>
            </form>
        </div>
        </>
    )
}

export default Signup;