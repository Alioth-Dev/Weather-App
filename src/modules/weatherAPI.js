// Takes City name as String and Return the raw json

export async function fetchWeather(location) {
    console.log("Searching Weather for Query "+ location)
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=PJXLRFZEMD6QR42U5BV9C7CYR&unitGroup=metric&include=current`)

    if (!response.ok) {
        throw new Error("Could not fetch weather, Check the City Name")
    }
    
    const data = await response.json()
    return data;
    
}