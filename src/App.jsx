import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import { fetchCurrentWeather, fetchForecast } from './api/weather';

function App() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bgClass, setBgClass] = useState('from-blue-400 to-blue-600');

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');
    setCurrentWeather(null);
    setForecast(null);

    try {
      const weatherData = await fetchCurrentWeather(city);
      const forecastData = await fetchForecast(city);
      
      setCurrentWeather(weatherData);
      setForecast(forecastData);
      updateBackground(weatherData.weather[0].main);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateBackground = (weatherMain) => {
    switch (weatherMain.toLowerCase()) {
      case 'clear':
        setBgClass('from-yellow-400 to-orange-500');
        break;
      case 'clouds':
        setBgClass('from-gray-400 to-gray-600');
        break;
      case 'rain':
      case 'drizzle':
      case 'thunderstorm':
        setBgClass('from-blue-700 to-gray-800');
        break;
      case 'snow':
        setBgClass('from-blue-100 to-blue-300');
        break;
      default:
        setBgClass('from-blue-400 to-blue-600');
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bgClass} transition-all duration-500 flex flex-col items-center py-10 px-4`}>
      <h1 className="text-4xl font-bold text-white mb-8 drop-shadow-md">Weather Dashboard</h1>
      
      <SearchBar onSearch={handleSearch} />

      {loading && (
        <div className="flex justify-center my-8">
           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      )}

      {error && (
        <div className="bg-red-500/20 backdrop-blur-md border border-red-500/50 p-4 rounded-xl text-white mb-8">
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
          <CurrentWeather data={currentWeather} />
          <Forecast data={forecast} />
        </>
      )}
    </div>
  );
}

export default App;
