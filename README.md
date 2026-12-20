# Pudding Weather

Aplicación web del clima con búsqueda por ciudad o geolocalización, pronóstico de la semana y temas visuales que cambian según las condiciones (soleado, lluvia, noche).

**Demo en vivo:** https://pudding-weather-app.vercel.app

![Captura de pudding-weather-app](https://s0.wp.com/mshots/v1/https%3A%2F%2Fpudding-weather-app.vercel.app?w=1200)

## Funcionalidades

- Clima actual por ciudad o por ubicación del navegador.
- Temperatura, humedad, viento, índice UV estimado y probabilidad de lluvia.
- Pronóstico semanal a partir de la API de OpenWeatherMap.
- Temas dinámicos y modo "cozy" con lluvia animada y música ambiental.

## Tecnologías

JavaScript · HTML · CSS · OpenWeatherMap API · Geolocation API

## Ejecutar localmente

1. Crea una cuenta gratuita en [OpenWeatherMap](https://openweathermap.org/api) y genera tu propia API key.
2. En `script.js`, reemplaza el valor de `apiKey` por tu clave:

   ```js
   const apiKey = 'TU_API_KEY_DE_OPENWEATHERMAP';
   ```

3. Sirve la carpeta con cualquier servidor estático (por ejemplo, la extensión Live Server de VS Code) y abre `index.html`.

> Nota de seguridad: nunca publiques una API key real en un repositorio. En producción, las claves deben vivir en un servidor o proxy, no en el código del navegador.

## Aprendizajes

- Consumo de APIs REST y manejo de respuestas asíncronas.
- Geolocalización del navegador con alternativa por defecto.
- Interfaces que reaccionan al estado de los datos.
