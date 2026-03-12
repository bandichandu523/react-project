import { useState } from "react";
import "./SearchTrain.css";

function SearchTrain(){

 const [source,setSource] = useState("");
 const [destination,setDestination] = useState("");
 const [date,setDate] = useState("");

 const handleSearch = () =>{
  const searchData = {source,destination,date};
  localStorage.setItem("search",JSON.stringify(searchData));
 }

 return(
  <div className="search-container">

   <div className="search-card">

   <h2>Search Trains</h2>

   <input 
   className="search-input"
   placeholder="Source"
   onChange={(e)=>setSource(e.target.value)}
   />

   <input 
   className="search-input"
   placeholder="Destination"
   onChange={(e)=>setDestination(e.target.value)}
   />

   <input 
   className="search-input"
   type="date"
   onChange={(e)=>setDate(e.target.value)}
   />

   <button className="search-btn" onClick={handleSearch}>
    Search
   </button>

   </div>

  </div>
 )

}

export default SearchTrain;