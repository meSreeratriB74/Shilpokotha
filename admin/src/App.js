import { BrowserRouter,Routes,Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Addproduct from "./pages/Addproduct";
import Listproduct from "./pages/Listproduct";
import Login from "./pages/Login";
import "./App.css"
import { Navigate } from "react-router-dom";
import Editproduct from "./pages/Editproduct";
function App(){

const PrivateRoute = ({children }) => {
  var isAuthenticated=localStorage.getItem("uname");
  return isAuthenticated ? children : <Navigate to="/login" />;
};

  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<PrivateRoute><Dashboard/></PrivateRoute>} />
       <Route path="/addproduct" element={<PrivateRoute><Addproduct/></PrivateRoute>} />
       <Route path="/listproduct" element={<PrivateRoute><Listproduct/></PrivateRoute>} />
       <Route path="/editproduct/:id" element={<PrivateRoute><Editproduct/></PrivateRoute>} />
         <Route path="/login" element={<Login/>} />
    </Routes>
    </BrowserRouter>


    </>
  )
}

export default App;