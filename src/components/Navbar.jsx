import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

 const navigate = useNavigate();

 const handleLogout = () => {
   localStorage.removeItem("user");
   navigate("/login");
 };

 return (
  <nav className="navbar">

   <div className="logo">
    IRCTC Booking
   </div>

   <div className="nav-links">

    <NavLink to="/" className="nav-item">
      Home
    </NavLink>

    <NavLink to="/profile" className="nav-item">
      Profile
    </NavLink>

    <NavLink to="/trains" className="nav-item">
      Train List
    </NavLink>

    <NavLink to="/search" className="nav-item">
      Search Train
    </NavLink>
    <NavLink to="/login" className="nav-item">
    <button className="logout-btn" onClick={handleLogout}>
      Login
    </button>
    </NavLink>

   </div>

  </nav>
 );
}

export default Navbar;