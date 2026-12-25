
import { useState } from "react";
import "./App.css";
import axios from "axios";


function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temperature, setTemperature] = useState("");
  const [description, setDescription] = useState("");
  function handleCity(evt){
    setCity(evt.target.value)
  }

  function getReport() {
    // if (city.trim() === "") {
    //   alert("Please enter a city name");
    //   return;
    // }

    var data = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=98ee8010d14619c26113efe41a6e376e&units=metric`)
    data.then(function(success){
      console.log(success.data)
      setWeather(success.data.weather[0].main)
      setDescription(success.data.weather[0].description)
      setTemperature(success.data.main.temp)
    })
  }

  return (
    <div className="website">

      <nav className="navbar">
        <h1 className="logo">ATMO<span>.</span></h1>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#report">Weather Report</a>
          <a href="#about">About</a>
        </div>

        <p className="nav-tagline">WEATHER & BEYOND</p>
      </nav>

      <main>
        <section className="hero" id="home">

          <div className="hero-content">
            <p className="eyebrow">YOUR PERSONAL WEATHER COMPANION</p>

            <h2>
              Your city's report
              <br />
              <span>is ready.</span>
            </h2>

            <p className="hero-description">
              Stay connected with the atmosphere around you.
              Discover the weather, temperature and conditions
              of your city with ATMO.
            </p>

            <div className="search-box">
              <input
                type="text"
                placeholder="Enter your city name"
                value={city}
                onChange={handleCity}
              />

              <button onClick={getReport}>
                Get Report <span>→</span>
              </button>
            </div>
          </div>

          <div className="hero-decoration">
            <div className="sun"></div>
            <div className="circle circle-one"></div>
            <div className="circle circle-two"></div>
            <p>READ THE SKY. FEEL THE MOMENT.</p>
          </div>

        </section>

        <section className="report-section" id="report">

          <div className="section-heading">
            <div>
              <p className="eyebrow">LIVE WEATHER DETAILS</p>
              <h2>Weather at a glance<span>.</span></h2>
            </div>

            <p className="section-note">
              A little closer to knowing your atmosphere.
            </p>
          </div>

          <div className="weather-details">

            <div className="weather-item">
              <p>Current weather condition</p>
              <h3>{weather || "--"}</h3>
              
            </div>

            <div className="weather-item">
              <p>Temperature in your city</p>
              <h3>
                {temperature|| "--"}
              </h3>
              
            </div>

            <div className="weather-item">
              <p>Atmospheric description</p>
              <h3>{description || "--"}</h3>
              
            </div>

          </div>
        </section>

        <section className="about-section" id="about">
          <p className="eyebrow">ABOUT ATMO</p>
          <h2>Every city has a story written in its sky.</h2>
          <p>
            ATMO brings your city's weather information together
            in one simple and beautiful experience.
          </p>
        </section>
      </main>

      <footer>
        <h2>ATMO<span>.</span></h2>
        <p>Your weather, beautifully presented.</p>
        <p className="copyright">© 2026 ATMO. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
