// Select all DOM elements
// has an Function to Update the required Data

const searchCity = document.querySelector(".searchInput");
const searchBtn = document.querySelector(".searchBtn");
const unitBtn = document.querySelectorAll(".unitBtn");
const locationName = document.querySelector(".locationName");
const dateTime = document.querySelector(".time");
const temperature = document.querySelector(".temperatureValue");
const temperatureUnit = document.querySelector(".temperatureUnit");
const weatherCondition = document.querySelector(".conditon")
const weatherIcon = document.querySelector(".weatherIcon");
const humidity = document.querySelector(".humidity span");
const precipitation = document.querySelector(".precipitation span");
const wind = document.querySelector(".wind span");

export function displayWeather(weatherObj) {
    // Will Just Change DOM values according to Object key Value pairs
    console.log(weatherObj);
    locationName.textContent = weatherObj.city;
    dateTime.textContent = weatherObj.dateTime;
    temperature.textContent = weatherObj.temperature;
    weatherIcon.src = `https://cdn.meteocons.com/3.0.0-next.10/svg/fill/${weatherObj.icon}.svg`;
    weatherCondition.textContent = weatherObj.condition
    humidity.textContent = `${weatherObj.humidity} %`;
    precipitation.textContent = `${weatherObj.precipitation} %`;
    wind.textContent = `${weatherObj.wind} km/hr`;
}

export function locationSearch(searchFn) {
    searchBtn.addEventListener("click", () => {
        searchFn(searchCity.value);
    });

    searchCity.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            searchFn(searchCity.value);
        }
    });
}

export function unitChanger(unitConverter) {
    unitBtn.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.classList.contains("active")) return  // ← already selected, stop here

            // swap active class
            unitBtn.forEach(b => b.classList.remove("active"))
            btn.classList.add("active")
            const tempInFahrenheit = unitConverter(
                temperature.textContent,
                temperatureUnit.textContent,
            );
            temperature.textContent = tempInFahrenheit;
            temperatureUnit.textContent = btn.textContent;


        });
    });
}


export function displayError(message) {
    locationName.textContent = message;
    dateTime.textContent = "--";
    temperature.textContent = "--";
    weatherIcon.src = "https://cdn.meteocons.com/3.0.0-next.10/svg/monochrome/not-available.svg";
    weatherCondition.textContent = "--"
    humidity.textContent = `-- %`;
    precipitation.textContent = `-- %`;
    wind.textContent = `-- km/hr`;
}