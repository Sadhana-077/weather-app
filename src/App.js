import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = () => {
    const API_KEY = "b427b9d711a2debcbe3d1240db21c414";

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    )
      .then((response) => response.json())
      .then((data) => {
        console.log(data);

        if (data.cod === 200) {
          setWeather(data);
        } else {
          alert(data.message);
        }
      })
      .catch((error) => {
        console.log(error);
        alert("Something went wrong");
      });
  };

  return (
    <div className="page">

      <div className="dashboard">

        <h1>Weather Report</h1>

        <p>I can give you a weather report about your city !</p>

        <input
          type="text"
          placeholder="Enter your City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <br />

        <button onClick={getWeather}>
          Get Report
        </button>

        <div className="result">

          <p>
            <b>Weather:</b>{" "}
            {weather ? weather.weather[0].main : ""}
          </p>

          <p>
            <b>Temperature:</b>{" "}
            {weather ? weather.main.temp + " °C" : ""}
          </p>

          <p>
            <b>Description:</b>{" "}
            {weather ? weather.weather[0].description : ""}
          </p>

        </div>

      </div>

    </div>
  );
}

export default App;