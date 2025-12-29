import React from 'react';

const Forecast = ({ data }) => {
  if (!data) return null;

  // Filter for one forecast per day (e.g., at 12:00 PM)
  const dailyForecast = data.list.filter((item) => item.dt_txt.includes("12:00:00"));

  return (
    <div className="max-w-4xl mx-auto">
      <h3 className="text-2xl font-bold text-white mb-4 pl-2">5-Day Forecast</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {dailyForecast.slice(0, 5).map((item) => {
           const date = new Date(item.dt * 1000).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
           const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;
           
           return (
            <div key={item.dt} className="bg-white/20 backdrop-blur-md border border-white/30 p-4 rounded-xl shadow-lg text-white flex flex-col items-center justify-between">
              <p className="font-semibold">{date}</p>
              <img src={iconUrl} alt={item.weather[0].description} className="w-12 h-12 my-2" />
              <p className="text-xl font-bold">{Math.round(item.main.temp)}°C</p>
              <p className="text-xs opacity-80 capitalize">{item.weather[0].description}</p>
            </div>
           );
        })}
      </div>
    </div>
  );
};

export default Forecast;
