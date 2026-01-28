import React from "react";
import "./weatherCSS.css"
import axios from "axios";

function Weather(){
    const [field,setfield]=React.useState("")
    const [info,setinfo]=React.useState({})

    const ChangeHandler=(e)=>{
        setfield(e.target.value)
    }
    const ClickHandler=()=>{
        let apiKey="5f114b623b2c42d49c3102625230807"
        axios.get(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${field}&aqi=no`)
        .then((res)=>{
            setinfo(res.data)
            console.log(res.data)
        })
        .catch((err)=>{
            console.log("Error ",err)
        })
    }
    
    return(
        <div class="main">
            <div class="NavBar">
                
                    <nav class="navbar border-body h4" data-bs-theme="light">Weather App</nav>

            </div>
            <div class="Field">
                <input onChange={ChangeHandler} className="form-control" type="text" placeholder="Enter City" /> <br/>
                <button onClick={ClickHandler} className="btn btn-dark" id="btn1" type="button">Submit</button>
            </div>
            <div class="Card">
                    {info.location &&  (
                        <div>
                            <div className="cardbody">
                                <h5>{info.location.name}, {info.location.region}</h5>
                                   <p>Localtime : {info.location.localtime}  </p>                                      
                                <img src={info.current.condition.icon} alt="Not Found!" />
                                <p>{info.current.condition.text}</p>
                                  <div class="weatherData">     
                                   <p>Humidity : {info.current.humidity}   </p>                                                                            
                                   <p>Cloud : {info.current.cloud}  </p>                                                                          
                                   <p>Temprature Celcius : {info.current.temp_c}°C  </p>                                                                             
                                   <p>Temprature Ferenhit : {info.current.temp_f}°F   </p> 
                                   <p>Air Pressure : {info.current.pressure_mb}</p>                                                                          
                                   <p> Wind kmph : {info.current.wind_kph}  </p>                                                                             
                                   <p>Wind mph : {info.current.wind_mph}  </p>                                                                                                                     
                                   <p>Wind Direction : {info.current.wind_dir}  </p>                                       
                                 </div>                                      
                            </div>
                        </div>
                    )}
                </div>

        </div>
    )
}

export default Weather