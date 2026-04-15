console.log("App is Working")

import "./css/style.css"

// Importing Modules
import { fetchWeather } from "./modules/weatherAPI.js";
import { processWeather } from "./modules/processWeather.js";
import { displayWeather, locationSearch } from "./modules/ui.js";


async function searchHandler(location) {
    const rawData = await fetchWeather(location)
    const weatherData = processWeather(rawData)
    displayWeather(weatherData)
}


locationSearch(searchHandler)

// Initializing App

searchHandler("Kanpur")