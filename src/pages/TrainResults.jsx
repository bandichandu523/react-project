import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import trainsData from "../data/trains";
import "./TrainResults.css";

function TrainResults(){

 const [trains,setTrains] = useState([]);
 const navigate = useNavigate();
console.log(trainsData)
 useEffect(()=>{
   setTrains(trainsData);
 },[]);

 const handleBook = (train)=>{
   localStorage.setItem("selectedTrain", JSON.stringify(train));
   navigate("/passenger");
 }

 return(

  <div className="train-container">

   <h2 style={{color:"black"}}>Available Trains</h2>

   <table className="train-table">

    <thead>
      <tr>
        <th>Train No</th>
        <th>Train Name</th>
        <th>Source</th>
        <th>Destination</th>
        <th>Departure</th>
        <th>Arrival</th>
        <th>Price</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>

    {trains.map((train)=>(
      <tr key={train.id}>

        <td>{train.trainNumber}</td>
        <td>{train.trainName}</td>
        <td>{train.from}</td>
        <td>{train.to}</td>
        <td>{train.departure}</td>
        <td>{train.arrival}</td>
        <td>₹{train.price}</td>

        <td>
          <button 
            className="book-btn"
            onClick={()=>handleBook(train)}
          >
            Book
          </button>
        </td>

      </tr>
    ))}

    </tbody>

   </table>

  </div>

 )

}

export default TrainResults;