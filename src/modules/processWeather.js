// Takes the Raw Json and convert it to Meaning full object and gets the required Data only (Temp, humidity, precipitation, wind and also time date year)

export function processWeather(rawData) {
    const processedData = {
        city: rawData.resolvedAddress,
        dateTime: new Date(rawData.days[0].datetime).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }),
        temperature: rawData.currentConditions.temp,
        icon: rawData.currentConditions.icon,
        condition: rawData.currentConditions.conditions,
        humidity: rawData.currentConditions.humidity,
        precipitation: rawData.currentConditions.precipprob,
        wind: rawData.currentConditions.windspeed,
    }
    return processedData
}