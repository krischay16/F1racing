import React from 'react'
import news1 from '../assets/news1.avif'
import news2 from '../assets/news2.avif'
import news3 from '../assets/news3.avif'
import news4 from '../assets/news4.avif'
import news5 from '../assets/news5.avif'

type News={
    img:string;
    headline:string;
}

const newsArray:News[]=[
    {img:news1, headline:"When Vettel triumphed over Alonso amid Interlagos drama"},
    {img:news2, headline:"Iconic fashion partnerships that shaped F1's style"},
    {img:news3, headline:"Cadiliac's bold F1 entry: A game-changer in motorsport"},
    {img:news4, headline:"Meckies expects more from Ferrari after 'disappoint"},
    {img:news5, headline:"F1 drivers vote for Hamilton as GOAT"},
]

const LatestNews = () => {
  return (
    <div className="container overflow-hidden mb-6">
       <p style={{ margin: 8, fontSize: 28, fontWeight: 700 ,color:'black' }}>Latest News</p>
      <div
        className="row hide-scrollbar"
        style={{ width: 'auto', height: '300px', overflowY: 'scroll' }}
      >
        {newsArray.map((ele) => (
          <div key={ele.headline} className="col-md-6 mb-3">
          <div key={ele.headline} className="d-flex align-items-center gap-3 rounded" style={{backgroundColor:"#f7f4f1"}}>
            <img height={100} src={ele.img} className="rounded effect" alt="news" />
            <p style={{ fontSize: 15, margin: 0 }}>{ele.headline}</p>
          </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestNews