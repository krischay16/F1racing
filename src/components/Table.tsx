import React from 'react'

const Table = () => {
  return (
    <div className="container bg-white mt-5 overflow-hidden" style={{ height: '52vh' }}>
      <header style={{fontSize:40,fontWeight:500}}>2025  SEASON</header>
        <table className="table small">
  <thead>
    <tr>
      <th>Pos</th>
      <th>Driver</th>
      <th>Nationality</th>
      <th>Team</th>
      <th>Points</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Oscar Piastri</td><td>Australia</td><td>McLaren</td><td>324</td></tr>
    <tr><td>2</td><td>Lando Norris</td><td>United Kingdom</td><td>McLaren</td><td>293</td></tr>
    <tr><td>3</td><td>Max Verstappen</td><td>Netherlands</td><td>Red Bull Racing</td><td>230</td></tr>
    <tr><td>4</td><td>George Russell</td><td>United Kingdom</td><td>Mercedes</td><td>194</td></tr>
    <tr><td>5</td><td>Charles Leclerc</td><td>Monaco</td><td>Ferrari</td><td>163</td></tr>
    <tr><td>6</td><td>Lewis Hamilton</td><td>United Kingdom</td><td>Ferrari</td><td>117</td></tr>
  </tbody>
</table>
<div style={{textAlign:'center'}}>
<button className="btn" style={{ fontWeight: 'bold', cursor: 'pointer', color: '#007bff'}}>
  Show all
</button>
</div>
</div>
  )
}
export default Table
