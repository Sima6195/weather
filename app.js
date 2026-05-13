const api = {
    key: "2fa73590fd8b5a4c6e68098ad5625395",
    base: "https://api.openweathermap.org/data/2.5/"
  };
  
  // Search input
  const searchbox = document.querySelector(".search-box");
  
  // Search button
  const searchBtn = document.querySelector(".search-btn");
  
  // Enter key search
  searchbox.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      getResults(searchbox.value);
    }
  });
  
  // Button click search
  searchBtn.addEventListener("click", function () {
    getResults(searchbox.value);
  });
  
  // Fetch weather data
  function getResults(query) {
    fetch(`${api.base}weather?q=${query}&units=metric&APPID=${api.key}`)
      .then(response => response.json())
      .then(displayResults)
      .catch(error => {
        console.log("Error:", error);
      });
  }
  
  // Display weather
  function displayResults(weather) {
  
    // Handle wrong city name
    if (weather.cod == "404") {
      alert("City not found");
      return;
    }
  
    console.log(weather);
  
    // City and country
    let city = document.querySelector(".location .city");
    city.innerText = `${weather.name}, ${weather.sys.country}`;
  
    // Date
    let now = new Date();
    let date = document.querySelector(".location .date");
    date.innerText = dateBuilder(now);
  
    // Temperature
    let temp = document.querySelector(".current .temp");
    temp.innerHTML = `${Math.round(weather.main.temp)}<span>°C</span>`;
  
    // Weather condition
    let weather_el = document.querySelector(".current .weather");
    weather_el.innerText = weather.weather[0].main;
  
    // Hi / Low temperature
    let hilow = document.querySelector(".hi-low");
    hilow.innerText = `${Math.round(weather.main.temp_min)}°C / ${Math.round(weather.main.temp_max)}°C`;
  
    // Feels like
    let feels = document.querySelector(".feels-like");
    feels.innerText = `Feels like: ${Math.round(weather.main.feels_like)}°C`;
  
    // Humidity
    let humidity = document.querySelector(".humidity");
    humidity.innerText = `Humidity: ${weather.main.humidity}%`;
  
    // Wind speed
    let wind = document.querySelector(".wind");
    wind.innerText = `Wind: ${weather.wind.speed} m/s`;
  
    // Weather icon
    let icon = document.querySelector(".weather-icon");
    icon.src = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;
  }
  
  // Build date
  function dateBuilder(d) {
  
    let months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December"
    ];
  
    let days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];
  
    let day = days[d.getDay()];
    let date = d.getDate();
    let month = months[d.getMonth()];
    let year = d.getFullYear();
  
    return `${day} ${date} ${month} ${year}`;
  }