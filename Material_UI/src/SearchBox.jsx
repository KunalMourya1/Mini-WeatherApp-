import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import {useState} from 'react';
import "./SearchBox.css";
export default function SearchBox({updateInfo}) {
    
    let[City , setCity] = useState("");
    let[Error,setError] = useState(false);
    console.log(Error);

    let weather_API = "12d1c7104750d51ce1c430dd15cd4af6";
    let weather_URL = "https://api.openweathermap.org/data/2.5/weather";
    
        let getWeather = async ()=>{
          try{
        let response = await fetch(`${weather_URL}?q=${City}&appid=${weather_API}&units=metric`);
        let jsonResponse = await response.json();
       console.log(jsonResponse);

       let res = {
        city : City,
        temp : jsonResponse.main.temp,
        tem_max : jsonResponse.main.temp_max,
        tem_min : jsonResponse.main.temp_min,
        weather : jsonResponse.weather[0].description
       }

       console.log(res);
       return res;
    }catch(err){
       throw err;

    }
    }
    

    let handleCity = (event) =>{
     setCity(event.target.value);
    }

    
       
    let handleForm = async (event) => {
      try{
      event.preventDefault();
      let newres = await getWeather();
      updateInfo(newres);
      setCity("");
    }catch(err){
      setError(true);
    }
    };
    
    return(
    <div className='Search-box'>
     <form onSubmit={handleForm}>
     <TextField id="city" value={City}  label="search city"  variant="outlined" required onChange={handleCity} />
        <br></br><br></br>
        <Button variant="contained" type="submit">
        Search
      </Button>
      {Error && <p style={{color:"red"}}>No such place in our database</p>}
      </form>
    </div>
    );
}