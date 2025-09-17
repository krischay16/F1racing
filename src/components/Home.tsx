import React from 'react'
import Nav2 from './Nav2';
import Playernews from './Playernews';
import Stories from './Stories'
import LatestNews from './LatestNews';
import Drivers from './Drivers'
import Table from './Table';
import Footer from './Footer';
const Home = () => {
  return (
    <div>
      <Nav2/>
      <Playernews/>
      <Stories/>
      <LatestNews/>
      <Drivers/>
      <Table/>
      <Footer/>
    </div>
  )
}

export default Home
