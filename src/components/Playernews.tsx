import React from 'react'
import player from '../assets/player.png'
import Newscard from './Newscard'
const Playernews = () => {
  return (
    <div style={{backgroundColor:'#f7f4f1'}}>
    <div className="sec3 container d-flex overflow-hidden " style={{ height: '60vh' }}>
  <div>
    <img
      className="rounded effect-hero"
      src={player}
      alt="player"
      style={{ height: '100%', width: '100%' }}
    />
  </div>
  <div style={{ marginLeft: 20 }}>
    <Newscard />
  </div>
</div>
</div>
  )
}

export default Playernews
