async function getWeather() {

    const location = document.getElementById("locationInput").value;
    if (!location) {
        alert("Please enter a city name!");
        return;
    }

    const apiURL = `http://api.weatherapi.com/v1/current.json?key=1f76276ea115489c99242610240308&q=${location}&aqi=yes`;

    try {
        const res = await fetch(apiURL);
        const data = await res.json();

        if (data.error) {
            alert("City not found. Try again.");
            return;
        }

        // Fill data into HTML
        document.getElementById("cityName").innerText = `${data.location.name}, ${data.location.country}`;
        document.getElementById("temp").innerText = data.current.temp_c + "°C";
        document.getElementById("condition").innerText = "Condition: " + data.current.condition.text;
        document.getElementById("humidity").innerText = "Humidity: " + data.current.humidity + "%";
        document.getElementById("wind").innerText = "Wind: " + data.current.wind_kph + " km/h";

        document.getElementById("icon").src = "https:" + data.current.condition.icon;

        // Air quality index
        document.getElementById("airQuality").innerText =
            "Air Quality Index (PM2.5): " + data.current.air_quality.pm2_5;

        // Show card
        document.getElementById("weatherResult").classList.remove("hidden");

    } catch (error) {
        alert("Error fetching weather data.");
        console.log(error);
    }
}
