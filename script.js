/* 🍮 PUDDING WEATHER - Lógica Final Limpia */

// 🔑 Configura tu propia API key de OpenWeatherMap (ver README)
const apiKey = 'TU_API_KEY_DE_OPENWEATHERMAP'; // Reemplaza con tu propia clave; nunca publiques una clave real 

const btn = document.getElementById('searchBtn');
const input = document.getElementById('cityInput');
const weatherCard = document.getElementById('weatherCard');
const weeklyContainer = document.getElementById('weeklyContainer');

// Traducciones y Emojis
const cuteDescriptions = {
  'Clear': 'Despejado ✨', 'Clouds': 'Nublado ☁️', 'Rain': 'Lluvia 🌧️',
  'Drizzle': 'Llovizna 💧', 'Thunderstorm': 'Tormenta ⚡', 'Snow': 'Nieve ❄️',
  'Mist': 'Neblina 🌫️', 'Fog': 'Niebla 🌫️'
};
const weatherIcons = {
  'Clear': '☀️', 'Clouds': '☁️', 'Rain': '🌧️', 'Drizzle': '💧',
  'Thunderstorm': '⚡', 'Snow': '❄️', 'Mist': '🌫️'
};


/* --- FUNCIÓN PRINCIPAL: PINTAR DATOS --- */
function pintarClimaActual(data) {
  weatherCard.style.display = 'block';
  const main = data.weather[0].main;
  const isNight = data.weather[0].icon.includes('n');

  // 1. Cambio de fondo del BODY
  document.body.classList.remove('bg-sunny', 'bg-rainy', 'bg-night');
  if (isNight) document.body.classList.add('bg-night');
  else if (['Rain', 'Drizzle', 'Thunderstorm'].includes(main)) document.body.classList.add('bg-rainy');
  else document.body.classList.add('bg-sunny');

  // 2. Cambio de color de la TARJETA interna
  weatherCard.classList.remove('weather-sunny', 'weather-rainy', 'weather-night');
  if (isNight) weatherCard.classList.add('weather-night');
  else if (['Rain', 'Drizzle', 'Thunderstorm'].includes(main)) weatherCard.classList.add('weather-rainy');
  else weatherCard.classList.add('weather-sunny');

  // 3. Datos
  document.getElementById('tempValue').innerText = Math.round(data.main.temp);
  document.getElementById('weatherDesc').innerText = cuteDescriptions[main] || main;
  document.getElementById('weatherIconMain').innerText = weatherIcons[main] || '🌡️';
  document.getElementById('humidValue').innerText = data.main.humidity + '%';
  document.getElementById('windValue').innerText = Math.round(data.wind.speed) + 'k/h';
  
  // 4. Simulaciones visuales
  let uv = isNight ? 0 : Math.max(1, Math.round((100 - data.clouds.all)/10));
  document.getElementById('uvValue').innerText = uv > 11 ? 11 : uv;
  let rain = ['Rain','Drizzle'].includes(main) ? 90 : (main === 'Clouds' ? 40 : 10);
  document.getElementById('rainProbValue').innerText = rain + '%';
}


/* --- PRONÓSTICO SEMANAL --- */
async function cargarPronostico(url) {
  try {
    const res = await fetch(url); const data = await res.json();
    const listaHTML = document.getElementById('weeklyList');
    listaHTML.innerHTML = ''; weeklyContainer.style.display = 'block';

    // Filtramos para tomar 1 dato por día (aprox a mediodía)
    const diasFiltrados = data.list.filter(item => item.dt_txt.includes('12:00:00'));

    diasFiltrados.forEach(dia => {
        const date = new Date(dia.dt * 1000);
        const nombreDia = date.toLocaleDateString('es-ES', { weekday: 'short' });
        const climaMain = dia.weather[0].main;
        const temp = Math.round(dia.main.temp);
        const icon = weatherIcons[climaMain] || '☁️';
        
        let colorClass = 'weather-sunny';
        if(['Rain', 'Drizzle', 'Thunderstorm'].includes(climaMain)) colorClass = 'weather-rainy';
        
        const card = document.createElement('div');
        card.className = `day-card ${colorClass}`;
        card.innerHTML = `<span class="day-name">${nombreDia}.</span><span class="day-icon">${icon}</span><span class="day-temp">${temp}°</span>`;
        listaHTML.appendChild(card);
    });
  } catch (error) { console.error("Error pronóstico", error); }
}


/* --- CONEXIÓN API --- */
async function consultarClima(lat, lon, city = null) {
  let url = '', forecastUrl = '';
  if (city) {
    url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`;
    forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=es`;
  } else {
    url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=es`;
    forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=es`;
  }

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Error');
    const data = await response.json();
    if (!city) input.value = data.name;
    pintarClimaActual(data);
    cargarPronostico(forecastUrl);
  } catch (error) { console.error(error); }
}


/* --- EVENTOS E INICIO --- */
btn.addEventListener('click', () => input.value && consultarClima(null, null, input.value));
input.addEventListener('keypress', (e) => e.key === 'Enter' && input.value && consultarClima(null, null, input.value));

window.addEventListener('load', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (pos) => consultarClima(pos.coords.latitude, pos.coords.longitude),
            () => consultarClima(null, null, 'Tokio') // Plan B
        );
    } else { consultarClima(null, null, 'Tokio'); }
});


/* --- MODO COZY (Sin frase) --- */
document.addEventListener('DOMContentLoaded', () => {
    const cozyBtn = document.getElementById('cozyBtn');
    const rainContainer = document.getElementById('rainContainer');
    const music = document.getElementById('cozyMusic');
    let isCozy = false;

    if(cozyBtn && rainContainer && music) {
        cozyBtn.addEventListener('click', () => {
            isCozy = !isCozy;
            cozyBtn.classList.toggle('active'); 
            if (isCozy) {
                cozyBtn.innerText = "🛑";
                rainContainer.style.display = 'block';
                music.volume = 0.4;
                music.play().catch(e => console.log("Audio bloqueado"));
            } else {
                cozyBtn.innerText = "☕";
                rainContainer.style.display = 'none';
                music.pause();
            }
        });
    }
});