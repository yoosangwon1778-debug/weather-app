
import { useRef, useState } from 'react'
import './App.css'
import WeatherCard from './components/WeatherCard'
const CITIES = ['Seoul', 'Busan', 'Jeju City', 'Tokyo', 'New York']

function App() {
  const [city,setCity]=useState('seoul')
  const [weather,setWeather]=useState(null)
  const [loading,setLoading]=useState(false)
  const [err,setErr]=useState('')
  const inputRef = useRef(null)
  return (
    <section>
      <div className="app">
        <h1>오늘의 날씨</h1>
        <div className="input-wrap">
          <input type="text" placeholder='도시 이름을 입력하세요' />
          <button>검색</button>
        </div>
        <div className="chips">
          {CITIES.map((name)=>(
            <button key={name}>{name}</button>
          ))}
        </div>
        <WeatherCard />
      </div>
    </section>
  )
}

export default App
