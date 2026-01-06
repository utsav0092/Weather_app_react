import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './Searchbox.css';
import { useState } from 'react';

const Searchbox = ({ onSearch }) => {

    const API_URL = "https://api.openweathermap.org/data/2.5/weather?";
    const API_KEY = "4a2a5e9f2b7f2fe9180ca036a316d52e";

    const [city, setCity] = useState('');
    const [error, setError] = useState(false);

    const getWeatherData = async (city) => {
        try {
            const response = await fetch(`${API_URL}q=${city}&appid=${API_KEY}&units=metric`);
            const data = await response.json();
            // console.log(data);
            let result = {
                name: data.name,
                country: data.sys.country,
                temp: data.main.temp,
                tempMin: data.main.temp_min,
                tempMax: data.main.temp_max,
                feelsLike: data.main.feels_like,
                humidity: data.main.humidity,
                pressure: data.main.pressure,
                weatherMood: data.weather[0].description,
                speed: data.wind.speed,
                sunset: data.sys.sunset,
                sunrise: data.sys.sunrise,
            };
            // console.log(result);
            // console.log(error);
            await onSearch(result); // Pass data to parent component
        } catch (err) {
            setError(true);
            // console.error(err);
            throw err;
        }
    }

    const handleChange = (e) => {
        // console.log(e.target.value);
        setCity(e.target.value);
    }

    const handleSubmit = (e) => {
        try {
            e.preventDefault();
            // console.log("Form submitted with city: ", city);
            getWeatherData(city);
            setCity("");
        } catch (err) {
            setError(true);
        }
    }

    return (
        <div className='search-box'>
            <form action="" onSubmit={handleSubmit}>
                <TextField id="standard-basic" variant="standard" required value={city} onChange={handleChange} label="Enter your city" />
                <Button type='submit' variant="contained" size="large">Search</Button>
                <br />
                <br />
            </form>
            {error && <p style={{ color: 'red' }}>Could not fetch weather data. Please try again.</p>}
        </div>
    );
};

export default Searchbox;