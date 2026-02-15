import { BrowserRouter,Routes,Route,Link } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/Register";
import Dashbord from "./pages/Dashbord";

function App(){
    return(
        <BrowserRouter>
            <nav>
                <Link to="/">Login</Link>
                <Link to="/register">Register</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Login/>} />
                <Route path="/register" element={<Register/>} />
                <Route path="/dashbord" element={<Dashbord/>} />
            </Routes>
        </BrowserRouter>
    )
}

export default App