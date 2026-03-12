import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
const navigate = useNavigate()
 const [name,setName] = useState("");
 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const handleSignup = () => {
   const user = {name,email,password};
   localStorage.setItem("user", JSON.stringify(user));
   alert("Signup successful");
   navigate('/')

 }

 return (
  <div className="signup-container">

   <div className="signup-card">

    <h2>Signup</h2>

    <input
     className="signup-input"
     placeholder="Name"
     onChange={(e)=>setName(e.target.value)}
    />

    <input required
     className="signup-input"
     placeholder="Email"
     onChange={(e)=>setEmail(e.target.value)}
    />

    <input required
     className="signup-input"
     type="password"
     placeholder="Password"
     onChange={(e)=>setPassword(e.target.value)}
    />

    <button className="signup-btn" onClick={handleSignup}>
      Register
    </button>

    <Link to="/login">
      <button className="login-btn">Login</button>
    </Link>

   </div>

  </div>
 )

}

export default Signup;