import React from 'react'
import {useNavigate} from 'react-router-dom'
import './Home.css'
const Home = () => {
const navigate=useNavigate()


  return (
    <div className="home-container">Home

    <h1>Welcome Home</h1>
    {/* <button onClick={onExplore}>Explore</button> */}

    </div>
  )
}

export default Home