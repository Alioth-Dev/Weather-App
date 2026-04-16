console.log("App is Working");

import "./css/style.css";

// Importing Modules
import { fetchWeather } from "./modules/weatherAPI.js";
import { processWeather } from "./modules/processWeather.js";
import {
    displayWeather,
    locationSearch,
    unitChanger,
    displayError,
} from "./modules/ui.js";

let weatherData = null;
async function searchHandler(location) {
    try {
        const rawData = await fetchWeather(location);
        const weatherData = processWeather(rawData);
        displayWeather(weatherData);
    } catch (error) {
        displayError(error);
    }
}

// Unit Conversion
function unitConvert(temp, unit) {
    if (unit == "°C") {
        // console.log(weatherData.temperature)
        return +(((temp - 32) * 5) / 9).toFixed(2);
    } else if (unit == "°F") {
        return +((temp * 9) / 5 + 32).toFixed(2);
    }
}
locationSearch(searchHandler);


// Initializing App
searchHandler("Kanpur");
unitChanger(unitConvert);
