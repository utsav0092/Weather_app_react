// import Searchbox from "./Searchbox";
import "./index.css";
import "./App.css";
import WeatherApp from "./WeatherApp";
// import InfoBox from "./InfoBox";

const App = () => {
  return (
    <>
      <div className="outer-container">
        <h1 className="main-heading">Weather App</h1>
        <div className="content-box">
          {/* <Searchbox />
          <InfoBox /> */}
          <WeatherApp />
        </div>
      </div>
    </>
  );
}

export default App;