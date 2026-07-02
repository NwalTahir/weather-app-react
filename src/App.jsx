import { useState } from 'react';
import axios from 'axios';
import { Analytics } from '@vercel/analytics/react';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  // INFO: write your OpenWeatherMap API Key here
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY; 

  const getWeather = async (e) => {
    e.preventDefault();
    if (!city) return;

    try {
      setError('');
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
      const response = await axios.get(url);
      setWeather(response.data);
    } catch {
      setWeather(null);
      setError('City not found. Please try again.');
    }
  };

  return (
    <>
      <div style={styles.container}>
        <div style={styles.weatherCard}>
          <h2 style={styles.title}>Weather App</h2>
          
          <form onSubmit={getWeather} style={styles.form}>
            <input 
              type="text" 
              placeholder="Enter city name..." 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={styles.input}
            />
            <button type="submit" style={styles.button}>Search</button>
          </form>

          {error && <p style={styles.error}>{error}</p>}

          {weather && (
            <div style={styles.info}>
              <h3>{weather.name}, {weather.sys.country}</h3>
              <h1 style={styles.temp}>{Math.round(weather.main.temp)}°C</h1>
              <p style={styles.desc}>{weather.weather[0].description}</p>
              <div style={styles.details}>
                <p>Humidity: {weather.main.humidity}%</p>
                <p>Wind: {weather.wind.speed} m/s</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <Analytics />
    </>
  );
}

// Simple Inline CSS Styling
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f0f2f5',
    fontFamily: 'Arial, sans-serif'
  },
  weatherCard: {
    background: '#ffffff',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0px 4px 15px rgba(0,0,0,0.1)',
    textAlign: 'center',
    width: '350px'
  },
  title: { margin: '0 0 20px 0', color: '#333' },
  form: { display: 'flex', gap: '10px', marginBottom: '20px' },
  input: {
    flex: 1,
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    outline: 'none'
  },
  button: {
    padding: '10px 15px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  error: { color: 'red', fontSize: '14px' },
  info: { marginTop: '20px' },
  temp: { fontSize: '48px', margin: '10px 0', color: '#111' },
  desc: { textTransform: 'capitalize', color: '#666', fontStyle: 'italic' },
  details: { display: 'flex', justifyContent: 'space-around', marginTop: '20px', color: '#555' }
};

export default App;
