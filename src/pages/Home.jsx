import React from 'react'
import Navbar from '../components/Navbar'
import './Home.css'
import { BrowserRouter ,Route,Routes} from 'react-router-dom'
import Login from "./Login";
import Signup from "./Signup";
import Profile from "./Profile";
import SearchTrain from "./SearchTrain";
import TrainResults from "./TrainResults";
import PassengerDetails from "./PassengerDetails";
import Payment from "./Payment";
import Confirmation from "./Confirmation";
import { Link } from 'react-router-dom';

const Home = () => {

  return (
    

      

    
        <div className="home-container">
      

      <div className="home-content">

        <h1>Welcome to IRCTC Booking System</h1>

        <p>
          Book your train tickets easily and quickly.
        </p>

        <div className="home-buttons">
          <Link to='/trains'><button>View Trains</button></Link>
          <Link to='/search'><button>Search Train</button></Link>
        </div>
        </div>
        </div>
     

      
  )
}

export default Home