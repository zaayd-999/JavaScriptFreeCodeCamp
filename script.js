let endpoint = "https://weather-proxy.freecodecamp.rocks/api/city/"

const weatherIconElement = document.getElementById("weather-icon");
const mainTemperatureElement = document.getElementById("main-temperature");
const feelsLikeElement = document.getElementById("feels-like");
const humidityElement = document.getElementById("humidity");
const windElement = document.getElementById("wind");
const windGustElement = document.getElementById("wind-gust");
const weatherMain = document.getElementById("weather-main");
const locationElement = document.getElementById("location");

async function getWeather(city) {
  const URL = endpoint + city;
  try {
    let response = await fetch(URL);
    if (!response.ok) {
      return undefined;
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log("An error occurred: " + error);
  }
}

async function showWeather(city) {
  try {
    const data = await getWeather(city);
    const { main, icon } = data.weather[0];
    weatherMain.innerText = main == undefined ? 'N/A' : main;
    weatherIconElement.src = icon == undefined ? 'src/weather1.png' : icon;
    const { temp, feels_like, humidity } = data.main;
    mainTemperatureElement.innerText = temp == undefined ? 'N/A' : temp+"°C";
    feelsLikeElement.innerText = feels_like == undefined ? 'N/A' : feels_like+"°C";
    humidityElement.innerText = humidity == undefined ? 'N/A' : humidity+"%";
    const { speed, gust } = data.wind;
    windElement.innerText = speed == undefined ? 'N/A' : speed+" km/h";
    windGustElement.innerText = gust == undefined ? 'N/A' : gust+" km/h";
    const { name } = data;
    locationElement.innerText = name;
  } catch (error) {
    alert("Something went wrong, please try again later");
  }
}

const weatherBtn = document.getElementById("get-weather-btn");
weatherBtn.addEventListener("click" , () => {
  let city = document.getElementById("selecter").value
  showWeather(city);
});