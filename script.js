const weatherMain = document.getElementById("weather-main");
const select = document.querySelector("select");
const getWeatherButton = document.getElementById("get-weather-btn");
let dataArr = [];

const weatherApiLoaded =
  "https://weather-proxy.freecodecamp.rocks/api/city/tokyo";

async function getWeather(city) {
  try {
    const url = `https://weather-proxy.freecodecamp.rocks/api/city/${city}`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Something went wrong, please try again later.");
    }
    const data = await res.json();
    console.log(data);
    return data;
  } catch (err) {
    console.log(err);
    alert("Something went wrong, please try again later.");
  }
}

async function showWeather(city) {
  const data = await getWeather(city);
  weatherMain.innerHTML = `
<div class="flex gap-30 justify-center p-5 bg-4ahfa7/70 backdrop-blur-md border border-white/20 rounded-xl shadow-lg ">
    <div class="flex flex-col align-center justify-center gap-2 text-justify">
    <h2 class="animate-reveal ${data.weather?.[0]?.main ?? "N/A"} text-xl font-semibold">
  ${data.weather?.[0]?.main ?? "N/A"}
</h2>

<img class="animate-reveal-horizontal w-20" id="weather-icon"
src="icons/${
    data.weather?.[0]?.main ? data.weather[0].main.toLowerCase() : "na"
  }.png">
    </div>
    <div class="flex flex-col gap-3">
    <h2 class="animate-reveal text-xl font-bold" id="location" class="location">${data.name ?? "N/A"}</h2>
    <p  class="animate-reveal-horizontal text-4xl font-semibold"id="main-temperature">${data.main?.temp ? data.main?.temp + "°C" : "N/A"}</p>
    </div>
</div>

<div class="bg-4ahfa7/70 backdrop-blur-md border border-white/20 rounded-xl shadow-lg flex flex-col gap-3 p-5">
    <h2 class="animate-reveal text-lg font-semibold">Air Conditions</h2>
    <div class="animate-reveal-horizontal flex flex-row gap-4 justify-evenly text-sm">
    <div class="flex flex-col gap-2">
    <p id="humidity">Humidity: ${
      data.main?.humidity ? data.main?.humidity + "%" : "N/A"
    }</p>
    <p id="wind">Winds: ${data.wind?.speed ? data.wind?.speed + " m/s" : "N/A"}</p></div>
    
    <div class="flex flex-col gap-2"><p id="feels-like">Feels Like: ${data.main?.feels_like ? data.main?.feels_like + " °C" : "N/A"}</p>
    <p id="wind-gust">Gust: ${data.wind?.gust ? data.wind?.gust + " m/s" : "N/A"}</p></div>
    
    </div>
</div>

`;
}

document.addEventListener("DOMContentLoaded", () => {
  showWeather("tokyo");
});

getWeatherButton.addEventListener("click", () => {
  showWeather(select.value);
});
