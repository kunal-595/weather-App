const apikey = "e366946854c30aceae89cdaf65278a33";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchButton = document.querySelector(".search button");
const weathericon = document.querySelector(".weathericon");

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apikey}`);
  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    const data = await response.json();
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    if (data.weather[0].main == "Clouds") {
      weathericon.src = "images/clouds.png.png";
    } else if (data.weather[0].main == "Clear") {
      weathericon.src = "images/clear.png.svg";
    } else if (data.weather[0].main == "Rain") {
      weathericon.src = "images/rain.png.png";
    } else if (data.weather[0].main == "Drizzle") {
      weathericon.src = "images/drizzle.png.png";
    } else if (data.weather[0].main == "Mist") {
      weathericon.src = "images/mist.png.png";
    } else if (data.weather[0].main == "Snow") {
      weathericon.src = "images/snow.png.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
}

searchButton.addEventListener("click", () => {
  checkWeather(searchBox.value);
});
