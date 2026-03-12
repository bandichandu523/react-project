import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Profile(){
const loc=useLocation();
 const navigate = useNavigate();
 const user = JSON.parse(localStorage.getItem("user"));

 useEffect(()=>{

   if(!user){
      navigate("/login");
   }

 },[user,navigate]);

 if(!user){
   return null;
 }

 return(

  <div>

   <h2>User Profile</h2>

   <p>Name : {user.name}</p>
   <p>Email : {user.email}</p>

  </div>

 )

}

export default Profile;