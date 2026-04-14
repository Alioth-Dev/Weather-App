// Select all DOM elements
// has an Function to Update the required Data

const searchCity = document.querySelector(".searchInput")
const searchBtn = document.querySelector(".searchBtn")
const unitBtn = document.querySelector(".unitBtn.active")
const locationName = document.querySelector(".locationName")
const time = document.querySelector(".time")
const temperature = document.querySelector(".temperature")
const weatherIcon = document.querySelector(".weatherIcon")
const humidity = document.querySelector(".humidity span")
const precipitation = document.querySelector(".precipitation span")
const wind = document.querySelector(".wind span")

const demoObj = {
    time: "14th April",
    city: "Kanpur",
    temperature: 24,
    humidity: 3,
    precipitation: 40,
    wind: 20,
}

export async function displayWeather(weatherObj) {
    // Will Just Change DOM values according to Object key Value pairs
}

export function locationSearch(searchFn) {
    searchBtn.addEventListener("click", () => {
        searchFn(searchCity.value)
    })

    searchCity.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            searchFn(searchCity.value)
        }
    })
}