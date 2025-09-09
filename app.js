const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weather_img = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');

const location_not_found = document.querySelector('.location-not-found');
const weather_body = document.querySelector('.weather-body');

const loader = document.querySelector('.loader');

async function checkWeather(city){
  if(!city) {
    alert("Please enter a city name!");
    return;
  }
  const api_key = "679502b6790780a82b54da64d310d792";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
  try{
    loader.style.display = "block";
  const weather_data = await fetch(`${url}`).then(response => response.json());
    loader.style.display = "none";

  if(weather_data.cod === `404`){
    location_not_found.style.display = "flex";
    weather_body.style.display = "none";
    return;
  }

  location_not_found.style.display = "none";
    weather_body.style.display = "flex";


  temperature.innerHTML = `${Math.round(weather_data.main.temp - 273.15)}°C`;
  description.innerHTML = `${weather_data.weather[0].description}`;
  humidity.innerHTML = `${weather_data.main.humidity}%`;
  wind_speed.innerHTML = `${weather_data.wind.speed}m/s`;

  switch(weather_data.weather[0].main){
    case 'Clouds' :
      weather_img.src = "./assets/cloud.png";
      break;
     case 'Clear' :
      weather_img.src = "./assets/clear.png";
      break;
     case 'Rain' :
      weather_img.src = "./assets/rain.png";
      break;
     case 'Mist' :
      weather_img.src = "./assets/mist.png";
      break;
     case 'Snow' :
      weather_img.src = "./assets/snow.png";
      break;
     default :
      weather_img.src = "./assets/clear.png";
  }
}catch (error) {
    console.error("Error fetching weather:", error);
    loader.style.display = "none";
    location_not_found.style.display = "flex";
    weather_body.style.display = "none";
  }
}
searchBtn.addEventListener('click',()=>{
  checkWeather(inputBox.value.trim());
});

inputBox.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    checkWeather(inputBox.value.trim());
  }
});
