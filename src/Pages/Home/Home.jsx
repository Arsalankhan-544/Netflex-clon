import React from 'react'
import './Home.css'
import Navbar from '../../Components/Navbar/navbar'
import hero_banner from '../../assets/banner-5.webp'
import logo_banner from '../../assets/the-protector.png'
import info_icon from '../../assets/info-icon.png'
import play_icon from '../../assets/play-icon.png'
import TaitleCards from '../../Components/TitleCards/TaitleCards'


const Home = () => {
  return (
    <div>
        <Navbar/>
        <div className='hero'>        
            <img className='hero_banner' src={hero_banner} alt="" />
            <img src={logo_banner} alt="" />
            <div className='hero_btn'>
              <button className='btn play-btn'><img src={play_icon} alt="" />play</button>
              <button className='btn info-btn'><img src={info_icon} alt="" />More info</button>

            </div>
         
        </div>
         <div>
            <TaitleCards
            title={"Blockbuster Movies"}
            category={"now_playing"}
            />
            </div>
            
            <TaitleCards
            title={"Only on Netflix"}
            category={"popular"}/>
            
            <TaitleCards
            title={"Upcoming"}
            category={"top_rated"}
            />
            <TaitleCards
            title={"Top Pic For You"}
            category={"upcoming"}
            />

    </div>
  )
}
export default Home