import Info from "./info.jsx";
import SearchBox from "./SearchBox.jsx";
import { useState } from "react";

export default function WeatherApp(){

    const[WeatherInfo, setWeatherInfo] = useState({
  city: "Delhi",
  temp: 12.25,
  temp_max: 12.25,
  temp_min: 12.25,
  weather: "clear",
});

let updateInfo = (newres) =>{
   setWeatherInfo(newres);
}
    return(
        <div style={{textAlign : "center"}}>
         <h2> Mini Weather App</h2>
         <SearchBox updateInfo={updateInfo}/>
         <Info info={WeatherInfo} />
        </div>
    );
}