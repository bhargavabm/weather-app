async function getWeather(){

    const apiKey = "b56a43b141bf2c1d7b8f22bd912f416d";
    const city = 
    document.getElementById("city").value;

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if(data.cod !== 200){
        alert("City not found");
        return;
    }

    document.getElementById("cityName").innerHTML = "City: " + data.name;
    document.getElementById("temperature").innerHTML = "Temperature: " + data.main.temp + " °C";
    document.getElementById("humidity").innerHTML = "Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").innerHTML = "Wind Speed: " + data.wind.speed + " m/s";
    document.getElementById("weather").innerHTML = "Weather: " + data.weather[0].description;
}
