import React, { useEffect, useInsertionEffect, useRef, useState } from 'react'
import './titleCards.css'
import Card_data from '../../assets/Cards/Card_data'
import { Link } from 'react-router-dom';
export default function TaitleCards({title,category}) {
  
  const [apidata,setapiData] = useState([])

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3YWE2NDA1YmJjOWJkZmE1Mjc2Y2JiMmZjMGI0MTU4OSIsIm5iZiI6MTc1NDMyNzExOS40MjUsInN1YiI6IjY4OTBlODRmYjVkMzk4YTNmNTdjZmQ2YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.4V5bLi17NExC0dsmAmk0GP1wfgnHlFanPCbXaCr8NlI'
  }
};


  const cardref = useRef();


  const handlewheel=(event)=>{
    event.preventDefault()
    cardref.current.scrolleft += event.deltaY;
  }

  useEffect(()=>{
    
fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setapiData(res.results))
  .catch(err => console.error(err));

    cardref.current.addEventListener('wheel',handlewheel)
  },[])
  
  return (
    <div className='titleCards'>
      <h2>{title}</h2>
      <div className='Card_list' ref={cardref}>
       {apidata.map((card,index)=>{
        return <Link to={`/player/${card.id}`} className='card' key={index}>
          <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} />
        <p>{card.title}</p>
        </Link>
        
       })}
      </div>
    </div>
  )
}
