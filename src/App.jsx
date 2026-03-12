import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import SearchTrain from "./pages/SearchTrain";
import TrainResults from "./pages/TrainResults";
import PassengerDetails from "./pages/PassengerDetails";
import Payment from "./pages/Payment";
import Confirmation from "./pages/Confirmation";
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import './App.css'

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <div className="app-content">

        <Routes>
          <Route path="/login" element={<Login />} /> 
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/search" element={<SearchTrain />} />
          <Route path="/trains" element={<TrainResults />} />
          <Route path="/passenger" element={<PassengerDetails />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;