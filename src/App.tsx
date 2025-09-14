import React from 'react';
import logo from './logo.svg';
import './App.css';
import Navbar  from './components/Navbar';
import Nav2 from './components/Nav2';
import Playernews from './components/Playernews';
import Stories from './components/Stories'
import LatestNews from './components/LatestNews';
import Drivers from './components/Drivers'
import Table from './components/Table';
import Footer from './components/Footer';
function App() {
  return (
    <div>
      <Navbar/>
      <Nav2/>
      <Playernews/>
      <Stories/>
      <LatestNews/>
      <Drivers/>
      <Table/>
      <Footer/>
    </div> 
  );
}

export default App;
