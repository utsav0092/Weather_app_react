import { useState } from "react";
import InfoBox from "./InfoBox";
import Searchbox from "./Searchbox";

const WeatherApp = () => {

    const [weatherInfo, setWeatherInfo] = useState({
        name: "",
        country: "",
        temp: 0,
        tempMin: 0,
        tempMax: 0,
        feelsLike: 0,
        humidity: 0,
        pressure: 0,
        weatherMood: "",
        speed: 0,
        sunrise: 0,
        sunset: 0,
    });

    const getSearchData = (data) => {
        setWeatherInfo(data);
    }

    return (
        <>
            <Searchbox onSearch={getSearchData} />
            <InfoBox info={weatherInfo} />
        </>
    );
}

export default WeatherApp;