import React, { useEffect, useState } from 'react';
import './weather.css';

export const Weather = () => {
  const apiKey = "8522115da0e5bc7e77cb8590db404daa";
  const [cityName, setCityName] = useState("London");
  const [cityData, setCityData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = (name) => {
    setLoading(true);
    setError(null);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(name)}&appid=${apiKey}&units=metric`;
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setCityData(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    // initial fetch on mount
    fetchWeather(cityName);
  // eslint-disable-next-line
  }, []);

  return (
    <div className="weather-container">
      <div className="weather-card">
        <div className="weather-title">Weather Display</div>

        <div className="field-row">
          <input
            className="input-field"
            type="text"
            value={cityName}
            onChange={(e) => setCityName(e.target.value)}
            placeholder="Enter city name"
          />
          <button className="primary-btn" onClick={() => fetchWeather(cityName)}>
            Get Weather
          </button>
        </div>

        {loading && <div className="status loading">Loading...</div>}
        {error && <div className="status error">Error: {error}</div>}

        {cityData && (
          <div className="data" role="region" aria-label="weather-data">
            <div className="data-row">
              <span className="data-name">{cityData.name}</span>
              <span className="data-value">{cityData.main?.temp}°C</span>
            </div>
            <div className="data-row">
              <span className="data-name">Description</span>
              <span className="data-value">{cityData.weather?.[0]?.description}</span>
            </div>
             <div className="data-row">
              <span className="data-name">Humidity</span>
              <span className="data-value">{cityData.main?.humidity}%</span>
            </div>
             <div className="data-row">
              <span className="data-name">Pressure</span>
              <span className="data-value">{cityData.main?.pressure} hPa</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;















