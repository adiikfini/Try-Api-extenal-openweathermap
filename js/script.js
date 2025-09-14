document.addEventListener("DOMContentLoaded", function () {
  const APIKey = "95854c13a1803cfd0071f5d221df8cf7";
  const APIUrl = "https://api.openweathermap.org/data/2.5/weather?";
  const ApiUrlPredict = "https://api.openweathermap.org/data/2.5/forecast?";
  const cityInput = document.getElementById("city-input");
  const searchButton = document.getElementById("search-button");
  const weatherDisplay = document.getElementById("weather-result");
  const weatherpredict = document.getElementById("weather-forecast");
  const groupedForecast = {};
    const forecastContainer = document.getElementById("weather-forecast");

  cityInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
      searchButton.click();
    }
  });

  searchButton.addEventListener("click", function () {
    const city = cityInput.value;
    if (city !== "") {
      getWeatherData(city);
      getWeatherForecast(city);
    } else {
      alert("Please enter a city name.");
    }
  });

  function getWeatherData(city) {
    // 4. Membangun URL fetch dengan parameter yang benar
    const fullURL = `${APIUrl}q=${city}&units=metric&appid=${APIKey}`;
    fetch(fullURL)
      .then((response) => {
        // Tambahkan penanganan jika kota tidak ditemukan (error 404)
        if (!response.ok) {
          throw new Error("Kota tidak ditemukan.");
        }
        return response.json();
      })
      .then((data) => {
        console.log(data); // Untuk debugging, sangat berguna!
        displayWeather(data);
      })
      .catch((error) => {
        console.error("Error fetching weather data:", error);
        alert(error.message); // Tampilkan pesan error yang lebih spesifik
      });
  }

  function displayWeather(data) {
    weatherDisplay.classList.remove("hidden");

    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherDisplay.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <img src="${iconUrl}" alt="Weather Icon">
            <p class="temperature">${data.main.temp.toFixed(1)} °C</p>
            <p class="description">${data.weather[0].description}</p>
            <div class="details">
                <p>Kelembapan: ${data.main.humidity}%</p>
                <p>Kecepatan Angin: ${data.wind.speed} m/s</p>
            </div>
        `;
  }

  function getWeatherForecast(city) {
    const fullURL = `${ApiUrlPredict}q=${city}&units=metric&appid=${APIKey}`;
    fetch(fullURL)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Kota tidak ditemukan.");
        }
        return response.json();
      })
      .then((data) => {
        console.log(data); // Untuk debugging, sangat berguna!
        displayWeatherForecast(data);
      })
      .catch((error) => {
        console.error("Error fetching weather forecast data:", error);
        alert(error.message); // Tampilkan pesan error yang lebih spesifik
      });
  }

  function displayWeatherForecast(data) {
    // Implementasi fungsi untuk menampilkan prakiraan cuaca
    console.log("inidalah data array" + data); // Untuk debugging, sangat berguna!
    weatherpredict.classList.remove("hidden");
    forecastContainer.innerHTML =
      '<h2>5-Day Forecast</h2><div class="forecast-container">';
    // Menampilkan prakiraan setiap 3 jam
    data.list.forEach((forecast) => {
      const date = new Date(forecast.dt * 1000);
      const dayName = date.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      if (!groupedForecast[dayName]) {
        groupedForecast[dayName] = [];
      }
      groupedForecast[dayName].push(forecast);
    });

    for (const day in groupedForecast) {
      // Buat elemen judul untuk setiap hari
      const dayTitle = document.createElement("h4");
      dayTitle.className = "forecast-day-title";
      dayTitle.textContent = day;

      forecastContainer.appendChild(dayTitle);

      // Buat kartu prakiraan untuk setiap jam di hari tersebut
      groupedForecast[day].forEach((forecast) => {
        const date = new Date(forecast.dt * 1000);
        const time = date.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        });
        const iconUrl = `https://openweathermap.org/img/wn/${forecast.weather[0].icon}.png`;

        const card = document.createElement("div");
        card.className = "forecast-card";
        card.innerHTML = `
                <p class="forecast-time">${time}</p>
                <img src="${iconUrl}" alt="Forecast Icon">
                <p class="forecast-temp">${forecast.main.temp.toFixed(1)}°C</p>
                <p class="forecast-desc">${forecast.weather[0].description}</p>
            `;
        forecastContainer.appendChild(card);
      });
    }
  }
});
