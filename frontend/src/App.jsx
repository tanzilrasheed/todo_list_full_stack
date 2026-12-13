import { BrowserRouter, Routes, Route } from "react-router";

import Signup from "./pages/Signup/Signup.jsx";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/signup" element={<Signup />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App;