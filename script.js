const apiKey = '5577c5ffac3072a7fd627f5adeab2d0e';
const apiUrl = 'https://api.openweathermap.org/data/2.5/';

document.getElementById('searchBtn').addEventListener('click', function () {
    const city = document.getElementById('cityInput').value;
    if (city) {
        getWeatherData(city);
    } else {
        alert('Please enter a city name');
    }
});

function getWeatherData(city) {
    // Fetch current weather
    fetch(`${apiUrl}weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                alert('City not found. Please check the name.');
            } else {
                displayCurrentWeather(data);
            }
        })
        .catch(error => {
            alert('Error fetching current weather. Please try again.');
            console.error('Current Weather Error:', error);
        });

    // Fetch 5-day forecast
    fetch(`${apiUrl}forecast?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                alert('City not found. Please check the name.');
            } else {
                displayForecast(data);
            }
        })
        .catch(error => {
            alert('Error fetching forecast. Please try again.');
            console.error('Forecast Error:', error);
        });
}

// Function to display current weather
function displayCurrentWeather(data) {
    const temperature = document.getElementById('temperature');
    const weatherCondition = document.getElementById('weatherCondition');

    temperature.innerHTML = `Temperature: ${data.main.temp}°C`;
    weatherCondition.innerHTML = `Condition: ${data.weather[0].description}`;
}

// Function to display 5-day forecast
function displayForecast(data) {
    const forecastCards = document.getElementById('forecastCards');
    forecastCards.innerHTML = ''; // Clear previous forecast

    const forecastList = data.list.filter(item => item.dt_txt.includes('12:00:00')); // Midday forecast

    forecastList.forEach(forecast => {
        const date = new Date(forecast.dt_txt).toLocaleDateString();
        const temp = forecast.main.temp;
        const condition = forecast.weather[0].description;

        const card = document.createElement('div');
        card.classList.add('col-md-2', 'forecast-card');
        card.innerHTML = `
            <h5>${date}</h5>
            <p>Temp: ${temp}°C</p>
            <p>${condition}</p>
        `;
        forecastCards.appendChild(card);
    });
}
