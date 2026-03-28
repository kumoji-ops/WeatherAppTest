// 1. Get elements 
const button = document.getElementById('getWeatherBtn');
const input = document.getElementById('cityInput');
const weatherResult = document.getElementById('weatherResult');
const errorMessage = document.getElementById('error-message');

// 2. Add event listener
button.addEventListener('click', function () {

    // 3. Get what the user typed
    const city = input.value;

    // 4. Check if input is empty as empty as my head

    if (city === "") {
        errorMessage.style.display = 'block';
        errorMessage.textContent = 'Please enter a city name!';
        return; // stops the function here 
    }

    // 5. Fetch weather from MY backend
    fetch(`http://localhost:3001/weather?city=${city}`)

    // 6. Convert response to JSON 
    .then(response => response.json())

    // 7. work with the data btw i'm copying this from cloud ai because i don't know how to do it
    .then(data => {
        
        // 8. Check if city is found
        if (data.cod === "404") {
            errorMessage.style.display = 'block';
            errorMessage.textContent = 'City not found, please try again!';
            weatherResult.innerHTML = '';
            return;
        }

        // 9. Hide the error message if everything is fine 
        errorMessage.style.display = 'none';
        // 10. Display the weather data

        weatherResult.innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Description: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

        });

});
