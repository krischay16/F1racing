import React, { useRef } from 'react'
import img1 from '../assets/p1.png'
import img2 from '../assets/p2.png'
import img3 from '../assets/p3.png'
import img4 from '../assets/p4.png'
import img5 from '../assets/p5.png'
import banner from '../assets/banner.avif'

type Driver = {
  img: string
}

const drivers: Driver[] = [
  { img: img1 }, { img: img2 }, { img: img3 }, { img: img4 }, { img: img5 },
  { img: img1 }, { img: img2 }, { img: img3 }, { img: img4 }, { img: img5 }
]

const Drivers = () => {
  const scrollRef = useRef<HTMLDivElement>(null)

  const moveRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' })
    }    
  }
  const moveLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left:-200, behavior: 'smooth' })
    }
  }
  return (
    <div className="container mt-4">
      <div className="d-flex align-items-center justify-content-between">
        <p style={{ margin: 8, fontSize: 28, fontWeight: 700, color: 'black' }}>Drivers</p>
        <p style={{ margin: 8, fontSize: 18, fontWeight: 400, color: 'black' }}>
          View all
          <button onClick={moveLeft} style={{ all: 'unset', cursor: 'pointer', marginLeft: 5 }}>
            {'<'}
          </button>
          <button onClick={moveRight} style={{ all: 'unset', cursor: 'pointer', marginLeft: 15 }}>
            {'>'}
          </button>
          
        </p>
      </div>

      {/* Attach the ref here */}
      <div
        ref={scrollRef}
        className="d-flex justify-content-start gap-3 bg-light hide-scrollbar"
        style={{ height: 250, overflowX: 'scroll' }}
      >
        {drivers.map((ele, index) => (
          <img
            key={index}
            src={ele.img}
            alt="driver"
            style={{ width: 180, flexShrink: 0, borderRadius: 4 }}
          />
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: 20 }}>
        <img
          src={banner}
          alt="banner"
          style={{ width:'100%',height:'550px', borderRadius: 8 ,objectFit:'cover'}}
        />
      </div>
    </div>
  )
}

export default Drivers
