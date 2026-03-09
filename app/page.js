'use client';

import { useState, useEffect, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import ForecastCard from '../components/ForecastCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import ThemeToggle from '../components/ThemeToggle';

const DEFAULT_CITIES = ['Manila', 'Cebu', 'Tacloban', 'Baybay'];

export default function Home() {
  const [cities, setCities] = useState([]);      // array of weather objects
  const [forecast, setForecast] = useState(null); // only for single search result
  const [isSingle, setIsSingle] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const loadDefaults = useCallback(async () => {
    setLoading(true);
    setError('');
    setForecast(null);
    setIsSingle(false);

    const results = await Promise.allSettled(
      DEFAULT_CITIES.map(c =>
        fetch(`/api/weather?city=${encodeURIComponent(c)}`).then(r => r.json())
      )
    );

    setCities(
      results
        .filter(r => r.status === 'fulfilled' && r.value.cod === 200)
        .map(r => r.value)
    );
    setLoading(false);
  }, []);

  // Load default 4 cities on first render
  useEffect(() => { loadDefaults(); }, [loadDefaults]);

  const handleSearch = async (city) => {
    // Blank search → reset to default 4 cities
    if (!city.trim()) {
      loadDefaults();
      return;
    }

    // Check localStorage cache (valid for 10 minutes)
    const cacheKey = `weather_${city.toLowerCase()}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < 10 * 60 * 1000) {
        setCities([data.weather]);
        setForecast(data.forecast);
        setIsSingle(true);
        setError('');
        return;
      }
    }

    setLoading(true);
    setError('');

    try {
      const [weatherRes, forecastRes] = await Promise.all([
        fetch(`/api/weather?city=${encodeURIComponent(city)}`),
        fetch(`/api/forecast?city=${encodeURIComponent(city)}`),
      ]);

      if (!weatherRes.ok) {
        const err = await weatherRes.json();
        throw new Error(err.message || 'City not found');
      }

      const weatherData = await weatherRes.json();
      const forecastData = await forecastRes.json();

      setCities([weatherData]);
      setForecast(forecastData);
      setIsSingle(true);

      localStorage.setItem(cacheKey, JSON.stringify({
        data: { weather: weatherData, forecast: forecastData },
        timestamp: Date.now(),
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <nav className="navbar">
        <h1>Weather Dashboard</h1>
        <ThemeToggle theme={theme} onToggle={() => setTheme(t => t === 'light' ? 'dark' : 'light')} />
      </nav>

      <div className="container">
        <SearchBar onSearch={handleSearch} />

        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}

        <div className={`city-grid${isSingle ? ' single-result' : ''}`}>
          {cities.map((w, i) => (
            <WeatherCard key={i} data={w} />
          ))}
        </div>

        {isSingle && forecast && (
          <div className="forecast-grid">
            {forecast.list
              .filter((_, i) => i % 8 === 0)
              .slice(0, 5)
              .map((item, i) => (
                <ForecastCard key={i} data={item} />
              ))}
          </div>
        )}
      </div>
    </>
  );
}

