const API_KEY = "f0fd98cab4c67c880a28dd6f4b04afda";

async function startWeather(){
  const city = document.getElementById('citySelect').value;
  const status = document.getElementById('status');
  const box = document.getElementById('weatherBox');

  status.innerText = "Loading...";
  box.style.display = "none";

  try{
    // STEP 1: GEOCODE API - City se Lat Lon lena
    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city},PK&limit=1&appid=${API_KEY}`;
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();
    if(geoData.length === 0) throw new Error("City nahi mili");

    const lat = geoData[0].lat;
    const lon = geoData[0].lon;

    // STEP 2: WEATHER API - Lat Lon se weather lena
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    const weatherRes = await fetch(weatherUrl);
    const data = await weatherRes.json();

    // STEP 3: SCREEN PAR DIKHANA
    document.getElementById('cityName').innerText = data.name;
    document.getElementById('temp').innerText = Math.round(data.main.temp) + "°C";
    document.getElementById('desc').innerText = data.weather[0].description;
    document.getElementById('lat').innerText = lat.toFixed(1);
    document.getElementById('lon').innerText = lon.toFixed(1);
    document.getElementById('hum').innerText = data.main.humidity + "%";
    document.getElementById('wind').innerText = data.wind.speed + " m/s";

    box.style.display = "block";
    status.innerText = "";
  } catch(err){
    status.innerText = "Error: " + err.message;
  }
}

startWeather();