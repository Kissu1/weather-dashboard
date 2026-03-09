import Image from 'next/image';

export default function WeatherCard({ data }) {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  const dateTime = new Date(data.dt * 1000).toLocaleString('en-US', {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div className="weather-card">
      <h2>{data.name}, {data.sys.country}</h2>
      <Image src={iconUrl} alt={data.weather[0].description} width={80} height={80} priority={false} />
      <p className="temp">{Math.round(data.main.temp)}°C</p>
      <p className="condition">{data.weather[0].description}</p>
      <div className="weather-details">
        <span className="detail-item">Humidity: {data.main.humidity}%</span>
        <span className="detail-item">Wind: {data.wind.speed} m/s</span>
        <span className="detail-item">{dateTime}</span>
      </div>
    </div>
  );
}
