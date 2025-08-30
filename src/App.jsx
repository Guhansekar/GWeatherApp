
import { useEffect, useState } from "react";
import "./App.css"
import search from "./assets/search.png"
import sun from "./assets/sun.png"
import huminity from"./assets/humidity.png";
import windicon from "./assets/wind.png"
import cloud from "./assets/clouds.png"
import snow from "./assets/snowman.png"
import rain from "./assets/rain.webp"
import drizzle from "./assets/drizzle.png"
import moon from "./assets/moon.png"

import { GetInfo } from "./GetInfo";
function App() {

  const apikey="85a1575192222fd4b978cde7222e48db";
  const[text,setText]=useState("chennai");
  const[icon,setIcon]=useState(sun);
  const[temp,setTemp]=useState(0);
  const[city,setCity]=useState("chennai");
  const[country,setCountry]=useState("india");
  const[lat,setLat]=useState(0);
  const[log,setLog]=useState(0);
  const[hum,setHum]=useState(0);
  const[wind,setWind]=useState(0);

  const[cityNotFound,setCityNotFound]=useState(false);
  
  useEffect(()=>{
getcityinfo();
  },[])

  const weatherIcons={
    "01d":sun,
    "01n":moon,
    "02d":cloud,
    "02n":cloud,
    "03d":drizzle,
    "03n":drizzle,
    "04d":sun,
    "04n":moon,
    "09d":rain,
    "09n":rain,
    "10d":rain,
    "10n":rain,
    "13d":snow,
    "13n":snow,
  };


  const handlecity=(e)=>{
    setText(e.target.value)
  }

  const getcityinfo=async()=>{
      setCityNotFound(false)
    let url=`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${apikey}&units=Metric`;
      let data=await fetch(url);
      let jdata=await data.json();
      console.log(jdata)
      if(jdata.cod == "404"){
        console.log("city not found")
        setLoading(false);
        setCityNotFound(true);
        return;
      }
      setWind(jdata.wind.speed);
      setCity(jdata.name);
      setHum(jdata.main.humidity);
      setLat(jdata.coord.lat);
      setLog(jdata.coord.lon);
      setTemp(jdata.main.temp);
      setCountry(jdata.sys.country);

      let iconid=jdata.weather[0].icon;
      setIcon(weatherIcons[iconid] || sun);
      console.log(iconid);
   
  }
  const handleSearchCity=(e)=>{

    if(e.key=="Enter"){
        getcityinfo();
    }
  }

  return (
    <>
      <div className='container'>
        <div className="input-container">
        <input type="text" className="search" value={text} onChange={(e)=>handlecity(e)} onKeyDown={(e)=>handleSearchCity(e)} />
          <div className="iconsearch"onClick={(e)=>getcityinfo(e)}>
            <img src={search}alt="no image"/>
          </div>
        </div>
        { cityNotFound && <div>city not found</div>}
        {!cityNotFound && <GetInfo icon={icon} temp={temp} city={city} country={country}
        lat={lat} log={log} humicon={huminity} hum={hum} wind={wind} windicon={windicon}
        className="iconsun"/>}

      </div>
    </>
  )
}

export default App
