import React from 'react'
import './WeatherCard.css'
const WeatherCard = () => {
  return (
    <div className="card">
      <h2>서울</h2>
      <div className="img-wrap">
        <img src="https://openweathermap.org/img/wn/02d@4x.png" alt="" />
      </div>
      <p className="temp">3°</p>
      <p className="desc">구름 조금</p>
      <div className="meta">
        <div><span>체감</span><strong>1°</strong></div>
        <div><span>습도</span><strong>60%</strong></div>
        <div><span>바람</span><strong>2.1m/s</strong></div>
      </div>
    </div>
  )
}

export default WeatherCard
