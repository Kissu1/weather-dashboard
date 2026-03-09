import Image from 'next/image';

export default function ForecastCard({ data }) {
  const date = new Date(data.dt * 1000).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;

  return (
    <div className="forecast-card">
      <p className="forecast-date">{date}</p>
      <Image src={iconUrl} alt={data.weather[0].description} width={40} height={40} />
      <p className="forecast-temp">{Math.round(data.main.temp)}°C</p>
      <p className="forecast-condition">{data.weather[0].description}</p>
    </div>
  );
}
