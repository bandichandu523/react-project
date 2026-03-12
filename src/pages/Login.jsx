import { useState } from "react";
import { Link ,useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
const navigate = useNavigate();
 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const handleLogin = () => {

   const storedUser = JSON.parse(localStorage.getItem("user"));


   if(!storedUser){
     alert("User not registered. Please signup first.");
     return;
   }
   if(email.length==0 && password==0){
    alert("Enter the Details")
   }
   else if(storedUser.email === email && storedUser.password === password){
      alert("Login Successful");
      navigate('/home',{user:email,password:password})
   }
   else{
      alert("Invalid Email or Password");
   }

 }

 return(
  <div className="login-container">

   <div className="login-card">

    <h2>Login</h2>

    <input required
     className="login-input"
     placeholder="Email"
     onChange={(e)=>setEmail(e.target.value)}
    />

    <input required
     className="login-input"
     type="password"
     placeholder="Password"
     onChange={(e)=>setPassword(e.target.value)}
    />

    <button className="login-btn" onClick={handleLogin}>
      Login
    </button>

    <Link to='/signup'>
      <button className="signup-btn">Sign Up</button>
    </Link>

   </div>

  </div>
 )

}

export default Login;