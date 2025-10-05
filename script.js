async function getWeather() {
    let city = document.getElementById("cityInput").value;
    let apiKey = "206aa1660f120970c9b804b14e7fa087"; // Replace with your OpenWeatherMap API key
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);
        let data = await response.json();

        if (data.cod === 200) {
            let weatherInfo = `
                <h2>${data.name}</h2>
                <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="icon">
                <p>🌡 Temperature: ${data.main.temp}°C</p>
                <p>☁ Condition: ${data.weather[0].description}</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
            `;
            document.getElementById("weatherInfo").innerHTML = weatherInfo;
        } else {
            document.getElementById("weatherInfo").innerHTML = `<p style="color:red;">City not found!</p>`;
        }
    } catch (error) {
        document.getElementById("weatherInfo").innerHTML = `<p style="color:red;">Error fetching data</p>`;
    }
}
