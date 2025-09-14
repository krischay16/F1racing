import React from 'react'
import player from '../assets/player.png'
import img1 from '../assets/img1.avif'
import img2 from '../assets/img2.avif'
import img3 from '../assets/img3.avif'
import img4 from '../assets/img4.avif'
import img5 from '../assets/img5.avif'
import { hover } from '@testing-library/user-event/dist/hover'

interface NewscardProps {
    img:string;
    headline:string;
}

const cards: NewscardProps[] = [
    {img:img1, headline:"When Vettel triumphed over Alonso amid Interlagos drama"},
    {img:img2, headline:"Iconic fashion partnerships that shaped F1's style"},
    {img:img3, headline:"Cadiliac's bold F1 entry: A game-changer in motorsport"},
    {img:img4, headline:"Meckies expects more from Ferrari after 'disappoint"},
    {img:img5, headline:"F1 drivers vote for Hamilton as GOAT"},
]

const Newscard = () => {

  return (
    <>
    <div className="d-flex flex-column gap-1 hide-scrollbar" style={{ width: 'auto' ,height:'100%' , overflowY:'scroll'}}>
      {cards.map((card, index) => (
        <div key={index} className="d-flex align-items-center gap-1 mt-1 mb-1" style={{backgroundColor:'white',padding:3,borderRadius:10}}>
          <img  height={90} src={card.img} className="rounded effect" alt="news" />
          <p style={{ fontSize: 15, margin: 0 }}>{card.headline}</p>
        </div>
      ))}
    </div>
    </>
  );
}


export default Newscard
