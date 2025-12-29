import React from 'react';

const CurrentWeather = ({ data }) => {
  if (!data) return null;

  const { name, main, weather, wind } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="bg-white/20 backdrop-blur-md border border-white/30 p-6 rounded-xl shadow-lg text-white max-w-md mx-auto mb-8 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-3xl font-bold">{name}</h2>
          <p className="text-lg capitalize">{weather[0].description}</p>
        </div>
        <img src={iconUrl} alt={weather[0].description} className="w-20 h-20" />
      </div>
      
      <div className="flex justify-between items-end mb-6">
         <h1 className="text-6xl font-bold">{Math.round(main.temp)}°C</h1>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center text-sm">
        <div className="bg-white/10 p-2 rounded-lg">
          <p className="font-semibold">Humidity</p>
          <p>{main.humidity}%</p>
        </div>
        <div className="bg-white/10 p-2 rounded-lg">
          <p className="font-semibold">Wind</p>
          <p>{wind.speed} m/s</p>
        </div>
        <div className="bg-white/10 p-2 rounded-lg">
          <p className="font-semibold">Feels Like</p>
          <p>{Math.round(main.feels_like)}°C</p>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
