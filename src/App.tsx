import React from 'react';
// import logo from './logo.svg';
import './App.css';
import Navbar  from './components/Navbar';
import Home from './components/Home';
import ContactUs from './components/ContactUs';

import { BrowserRouter as Router,Route,Routes} from 'react-router-dom';

function App() {
  return (
    <div>     
      <Router>
              <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/contact" element={<ContactUs/>} />
      </Routes>
      </Router>
    </div> 
  );
}

export default App;
