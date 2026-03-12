import { useState } from "react";

function PassengerDetails(){

 const [name,setName] = useState("");
 const [age,setAge] = useState("");
 const [gender,setGender] = useState("");

 const handleAddPassenger = () =>{
   const passenger = {name,age,gender};

   const list = JSON.parse(localStorage.getItem("passengers")) || [];

   list.push(passenger);

   localStorage.setItem("passengers",JSON.stringify(list));
 }

 return(
  <div>

  <h2>Add Passenger</h2>

  <input placeholder="Name"
  onChange={(e)=>setName(e.target.value)}
  />

  <input placeholder="Age"
  onChange={(e)=>setAge(e.target.value)}
  />

  <select onChange={(e)=>setGender(e.target.value)}>
   <option>Male</option>
   <option>Female</option>
  </select>

  <button onClick={handleAddPassenger}>
   Add Passenger
  </button>

  </div>
 )

}

export default PassengerDetails;