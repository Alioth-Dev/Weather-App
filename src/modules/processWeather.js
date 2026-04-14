// Takes the Raw Json and convert it to Meaning full object and gets the required Data only (Temp, humidity, precipitation, wind and also time date year)

export function processWeather(rawData) {
    const processedData = {
        city: rawData.resolvedAddress,
        dateTime: rawData.days[0].datetime,
        temperature: rawData.currentConditions.temp,
        icon: rawData.currentConditions.icon,
        condition: rawData.currentConditions.condition,
        humidity: rawData.currentConditions.humidity,
        precipitation: rawData.currentConditions.precipprob,
        wind: rawData.currentConditions.windspeed,
    }
    return processedData
}