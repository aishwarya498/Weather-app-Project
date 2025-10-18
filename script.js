async function getWeather() {
  const city = document.getElementById("city").value;
  const apiKey = "98f3b8dcde01dcb0050e5d9d87304e6c"
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  

    const response = await fetch(url);
  const data = await response.json();

  if (data.cod === 200) {
    document.getElementById("weather").innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡️ Temp: ${data.main.temp} °C</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>💨 Wind: ${data.wind.speed} m/s</p>
      <p>☁️ Condition: ${data.weather[0].description}</p>
    `;
  } else {
    document.getElementById("weather").innerHTML = `<p>❌ City not found!</p>`;
  }
}

if (data.cod === 200) {
  const icon = data.weather[0].icon; // get icon code from API

  document.getElementById("weather").innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <img src="http://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather icon">
    <p>🌡️ Temp: ${data.main.temp} °C</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>💨 Wind: ${data.wind.speed} m/s</p>
    <p>☁️ Condition: ${data.weather[0].description}</p>
  `;
}