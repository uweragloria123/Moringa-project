## DOCUMENTATION

# Title & Objective

1. Title
   "Building a Weather App in React using OpenWeather API"
2. Objective
   -> The technology i used was the React.js(Frontend Framework) and OpenWeatherMap API(Data source).

-> the reason i chose it , I wanted to learn to build dynamic web application, understand API integratiion in React and have hand on practice to a real-world project development.

-> End Goal ,was to build a weather app that displays temperature, Shows humidity, shows wind speed and updates UI dynamically.

## Quick Summary of the Technology

1. What is React?
   React is a JavaScript library used to build interactive user interfaces.

2. Where is it used?

- Web applications
- Dashboards
- Mobile apps (React Native)

3. Real-world Example

- Instagram
- Netflix
- Facebook

4. What is OpenWeather API?
   An API that provides real-time weather data for cities worldwide.

## System Requirements

1. Operating System
   -Windows

2. Tools Required

- VS Code (Code Editor)
- Node.js
- Browser (Chrome recommended)

3. Packages

- npm (Node Package Manager)
- Vite (for React setup)

## Installation & Setup Instructions

🔹 Step 1: Create React App using Vite
<npm create vite@latest/>

🔹 Step 2: Install Dependencies
<npm install/>

🔹 Step 3: Run the App
<npm run dev/>

🔹 Step 4: Install API
Create .env file:
VITE_APP_ID=your_api_key

🔹 Step 5: Project Structure
react-app-js/
├── node_modules/ # Installed dependencies
├── public/ # Static public files
├── src/ # Main source code
│ ├── assets/ # Images and icons (cloud.png, sun.png, etc.)
│ ├── components/ # React components (Weather.jsx)
│ ├── App.css # App styling
│ ├── App.jsx # Root component
│ ├── index.css # Global styles
│ ├── index.jsx # Entry file (older structure)
│ └── main.jsx # Main React entry point (Vite)
│
├── .env # Environment variables (API key)
├── .gitignore # Git ignored files
├── Doc.md # Project documentation file
├── eslint.config.js # ESLint configuration
├── index.html # Main HTML file
├── package-lock.json # Dependency lock file
├── package.json # Project dependencies & scripts
├── README.md # Project guide
└── vite.config.js # Vite configuration

### Minimal Working Example

# Description

This example fetches weather data for a city and displays temperature

# CODES:

import React, { useEffect, useRef, useState} from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import cloud_icon from '../assets/cloud.png'
import humidity_icon from '../assets/humidity.png'
import snow_icon from '../assets/snow.png'
import sun_icon from '../assets/sun.png'
import wind_icon from '../assets/wind.png'
import weather_icon from '../assets/weather.png'
const Weather = () => {
const inputRef = useRef()
const [weatherData, setWeatherData] = useState(false);
const allIcons = {
"01d": sun_icon,
"01n": humidity_icon,
"02d": cloud_icon,
"02n": snow_icon,
"03d": wind_icon,
"04d": weather_icon,
}
const search = async (city) => {
if(city === ""){
alert("Enter City Name");
return;
}
try {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

    const icon = allIcons[data.weather[0].icon] || sun_icon;

    setWeatherData({
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      temperature: Math.floor(data.main.temp),
      location: data.name,
      icon: icon
    });

} catch (error) {
console.error(error);
}
};

useEffect(() => {
search("London");
// eslint-disable-next-line react-hooks/exhaustive-deps
}, []);
return (
<div className='weather'>
<div className="search-bar">
<input ref={inputRef} type="text" placeholder='Search'/>
<img src={search_icon} alt='' onClick={()=>search(inputRef.current.value)}/>
</div>
<img src={weatherData.icon} alt='' className='weather-icon'/>
<p className='temperature'>{weatherData.temperature}°C</p>
<p className='location'>{weatherData.location}</p>
<div className="weather-data">
<div className="col">
<img src={humidity_icon} alt=''/>
<div>
<p>{weatherData.humidity} %</p>
<span>Humidity</span>
</div>
</div>
<div className="col">
<img src={wind_icon} alt=''/>
<div>
<p>{weatherData.windSpeed} km/h</p>
<span>Wind Speed</span>
</div>

      </div>
     </div>
    </div>

)
}

export default Weather

# Expected Output:

location: London
Temperature: 9°C
Humidity: 44%
Wind Speed: 8.23km/h

### AI Prompt Journal

🔹 Prompt 1

Prompt used:

“Why is my weather API not returning data in React?”

AI Help:

- Identified wrong API endpoint
- Suggested correct API

🔹 Prompt 2

Prompt used:

“Fix React useEffect warning setState inside effect”

AI Help:

- Explained warnings
- Provided correct usage

🔹 Prompt 3

Prompt used:

“Why are my images not loading in React Vite?”

AI Help:

- Found wrong file path
- Explained folder structure

### Common Issues & Fixes

❌ Issue 1: No Data Displayed

Cause: Wrong API (history API)
Fix: I used correct endpoint

❌ Issue 2: Images Not Showing

Cause: Wrong file path
Fix: I used the correct path

❌ Issue 3: React Errors (useEffect)

Cause: ESLint warnings
Fix: simplify logic

### References

# Official Docs

React: https://react.dev
OpenWeather API: https://openweathermap.org/api

# Videos

React beginner tutorials (YouTube)

### “I used AI as a support tool to debug errors and improve my understanding, but I built and tested the application myself.”

### how AI improved my productivity or clarity.

AI significantly improved my workflow by Reducing debugging time, Providing step-by-step explanations, Helping structure my code correctly and Assisting in writing professional documentation.

Also AI helped me better understand How React Hooks (useState, useEffect) work, How APIs are integrated into applications, How to structure a React project and How to debug errors effectively
