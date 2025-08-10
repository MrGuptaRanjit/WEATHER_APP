const apiKey = "62d857dd6b8df7fe6e7a370f3fd431f5"; 

document.getElementById("search-btn").addEventListener("click", () => {
    const city = document.getElementById("city-input").value.trim();
    if (city) {
        getWeather(city);
    } else {
        alert("Please enter a city name.");
    }
});

function getWeather(city) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            if (data.cod === "404") {
                alert("City not found!");
                return;
            }

            document.getElementById("city-name").textContent = `${data.name}, ${data.sys.country}`;
            document.getElementById("temperature").textContent = `${data.main.temp.toFixed(1)}°C`;
            document.getElementById("description").textContent = data.weather[0].description;
            document.getElementById("humidity").textContent = data.main.humidity;
            document.getElementById("wind").textContent = (data.wind.speed * 3.6).toFixed(1); // m/s to km/h
            document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            document.getElementById("weather-card").classList.remove("hidden");
        })
        .catch(err => console.error("Error fetching data:", err));
}
