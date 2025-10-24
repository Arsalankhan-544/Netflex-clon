import React, { useEffect, useRef, useState } from 'react'
import './player.css'
import back_arrow from '../../assets/back-arrow-icon.png'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
function Player() {
  const[apidata,setapiData] = useState({
    name:"",
    key:"",
    published_at:"",
    type:""
  })

 const Navigate = useNavigate()
  const {id} = useParams()

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3YWE2NDA1YmJjOWJkZmE1Mjc2Y2JiMmZjMGI0MTU4OSIsIm5iZiI6MTc1NDMyNzExOS40MjUsInN1YiI6IjY4OTBlODRmYjVkMzk4YTNmNTdjZmQ2YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.4V5bLi17NExC0dsmAmk0GP1wfgnHlFanPCbXaCr8NlI'
  }
};

  useEffect(()=>{
    
fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setapiData(res.results[0]))
  .catch(err => console.error(err));
  },[])



  return (
  <div className='player'>
    <img src={back_arrow} onClick={()=> Navigate(-2)} alt="" />
    <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apidata.key}`} frameborder="0"></iframe>
   <div className='player-info'>
    <p>{apidata.published_at}</p>
    <p>{apidata.name}</p>
    <p>{apidata.type}</p>
   </div>
  </div>
  )
}
export default Player;
