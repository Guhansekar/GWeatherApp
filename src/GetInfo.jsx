import React from 'react'

export const GetInfo = ({icon,temp,city,country,lat,log,humicon,hum,wind,windicon}) => {
  return (
    <>
    <div className='image'>
        <img src={icon} alt="sun"></img>
    </div>
    <div className="temp">{temp}°C</div>
    <div className='city'>{city}</div>
    <div className="country">{country}</div>
    <div className="cord">
        <div>
        <span className="lat">latitude</span>
        <span>{lat}</span>
        </div>
        <div>
        <span className="log">longitude</span>
        <span>{log}</span>
        </div>
    </div>
    <div className='data-container'>
        <div className='huminity'>
            <img src={humicon}></img>
            <div>{hum} %</div>
            <div className='text'>huminity</div>
        </div>

        <div className='wind'>
            <img src={windicon}></img>
            <div>{wind} km/h</div>
            <div className='text'>wind-speed</div>
        </div>

    </div>
    </>
  )
}
