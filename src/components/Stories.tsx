import React from 'react'
import s1 from '../assets/story1.jpeg'

import s3 from '../assets/story3.jpeg'
import s4 from '../assets/story4.jpeg'

interface Story {
  img: string;
}

const images: Story[] = [
  { img: s1 },
  { img: s3 },
  { img: s4 },      
  { img: s1 },
  { img: s3 },
  { img: s4 },
  { img: s1 },
  { img: s3 },
  { img: s4 },   
]

const Stories = () => {
  return (
    <div className="container overflow-hidden mb-2" style={{ height: '46vh'}}>
      <p style={{ margin: 8, fontSize: 28, fontWeight: 700 }}>Stories</p>
      <div className="d-flex gap-3">  {/* gap-3 adds spacing */}
        {images.map((img, index) => (
          <img 
            key={index} 
            src={img.img} 
            alt={`Story ${index + 1}`} 
            style={{ height: '260px',  borderRadius: 8 }} 
          />
        ))}
      </div>
    </div>
  )
}

export default Stories
