console.log("App is Working")

import "./css/style.css"

// Importing Modules
import { fetchWeather } from "./modules/weatherAPI.js";
import { displayWeather, locationSearch } from "./modules/ui.js";

locationSearch(fetchWeather)