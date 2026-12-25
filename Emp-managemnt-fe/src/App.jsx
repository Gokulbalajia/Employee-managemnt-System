
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employe";
import AddEmployee from "./pages/AddEmploye";
import Departments from "./pages/Departments";
import UserManagement from "./pages/UserManagement";
import Profile from "./pages/Profile";
// import Sidebar from "./components/Sidebar";
import MainLayout from "./layouts/Mainlayout";

function App() {
  return (
    <BrowserRouter>
    
    {/* <Sidebar/> */}
      <Routes>
       
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup/>}/>
        
      <Route element={<MainLayout/>}>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/employees" element={<Employees/>}/>
        <Route path="/add-employee" element={<AddEmployee/>}/>
        <Route path="/departments" element={<Departments/>}/>
        <Route path="/users" element={<UserManagement/>}/>
        <Route path="/profile" element={<Profile/>}/>
      </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
