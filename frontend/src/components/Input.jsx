import { useState } from "react";

const Input = ({ placeholder, id, valueRef, type }) => {
    const [value, setValue] = useState("");
    function handleChange(e) {
        let newValue = e.target.value;
        valueRef.current = newValue;
        setValue(newValue);
    }
    return (
        <>
        <input type={type} placeholder={placeholder || ""} id={id || ""} onChange={handleChange} value={value} />
        </>
    )
}

export default Input;