document.addEventListener('DOMContentLoaded', () => {
    // --- IMPORTANT ---
    // REPLACE 'YOUR_API_KEY' with your actual API key from OpenWeatherMap
    const apiKey = '7022c22d013a53a409b3ec4e8d52abf6'; 
    
    const searchBtn = document.getElementById('search-btn');
    const cityInput = document.getElementById('city-input');
    const weatherInfo = document.getElementById('weather-info');
    const forecastInfo = document.getElementById('forecast-info');

    searchBtn.addEventListener('click', () => {
        const city = cityInput.value.trim();
        if (city) {
            getWeatherData(city);
        }
    });

    function getWeatherData(city) {
        const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

        // Fetch current weather
        fetch(currentWeatherUrl)
            .then(response => response.json())
            .then(data => {
                displayCurrentWeather(data);
            })
            .catch(error => {
                console.error('Error fetching current weather:', error);
                weatherInfo.innerHTML = `<p>Could not fetch weather data. Please check the city name.</p>`;
            });

        // Fetch 5-day forecast
        fetch(forecastUrl)
            .then(response => response.json())
            .then(data => {
                displayForecast(data);
            })
            .catch(error => {
                console.error('Error fetching forecast:', error);
                forecastInfo.innerHTML = `<p>Could not fetch forecast data.</p>`;
            });
    }

    function displayCurrentWeather(data) {
        if (data.cod !== 200) {
            weatherInfo.innerHTML = `<p>${data.message}</p>`;
            return;
        }

        const { name, main, weather, wind } = data;
        const weatherHtml = `
            <div class="weather-card">
                <h3>${name}</h3>
                <img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" alt="${weather[0].description}">
                <p><strong>Temperature:</strong> ${main.temp} °C</p>
                <p><strong>Humidity:</strong> ${main.humidity}%</p>
                <p><strong>Wind Speed:</strong> ${wind.speed} m/s</p>
                <p><strong>Description:</strong> ${weather[0].description}</p>
            </div>
        `;
        weatherInfo.innerHTML = weatherHtml;
    }

    function displayForecast(data) {
        if (data.cod !== "200") {
            forecastInfo.innerHTML = `<p>${data.message}</p>`;
            return;
        }

        forecastInfo.innerHTML = '';
        const forecastList = data.list;

        for (let i = 0; i < forecastList.length; i += 8) { // Data is every 3 hours, so 8*3=24 hours
            const forecast = forecastList[i];
            const date = new Date(forecast.dt_txt).toLocaleDateString();
            const { main, weather } = forecast;

            const forecastHtml = `
                <div class="forecast-card">
                    <p><strong>${date}</strong></p>
                    <img src="https://openweathermap.org/img/wn/${weather[0].icon}.png" alt="${weather[0].description}">
                    <p>${main.temp} °C</p>
                </div>
            `;
            forecastInfo.innerHTML += forecastHtml;
        }
    }
});