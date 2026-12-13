import Input from "./Input";

// Used as a child component in Signup.jsx to create a form field.
const FormField = ({ fieldName, inputType, valueRef }) => {
    return (
        <>
        <label htmlFor={fieldName.toLowerCase()}>
            {fieldName}:
            <Input 
                placeholder={`Enter your ${fieldName}`} 
                id={fieldName.toLowerCase()} 
                valueRef={valueRef}
                type={inputType}
            />
        </label>
        </>
    )
}

export default FormField;