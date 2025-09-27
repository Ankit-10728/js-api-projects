const search = document.querySelector(".search");
const current = document.querySelector(".location");

const curImage = document.querySelector(".cur-img img");
const curDeg = document.querySelector(".cur-info");
const curInfo = document.querySelector(".cur-img-info");
const hourly = document.querySelector(".bottom");
// alert("connected");

const fallbackWeatherData = {
    code: Array(10).fill("NoCode"),    // or null
    temp: Array(10).fill("Null"),
    time: Array(10).fill("Null")
};



const weatherCodeMap = {
    0: "Clear", 1: "Clear", 2: "Clear",
    3: "Clouds",
    45: "Mist", 48: "Mist",
    51: "Rain", 53: "Rain", 55: "Rain", 56: "Rain", 57: "Rain",
    61: "Moderate-Heavy Rain", 63: "Moderate-Heavy Rain", 65: "Moderate-Heavy Rain",
    66: "Moderate-Heavy Rain", 67: "Moderate-Heavy Rain", 80: "Moderate-Heavy Rain",
    81: "Moderate-Heavy Rain", 82: "Moderate-Heavy Rain",
    71: "Snow", 73: "Snow", 75: "Snow", 77: "Snow", 85: "Snow", 86: "Snow",
    95: "Thunder",
    96: "Thunder-Rain", 99: "Thunder-Rain"
};

const getLatLon = async (city) => {
    try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
        const cityData = await res.json();
        console.log(cityData);
        return cityData;
    } catch (error) {
        console.log("Something went wrong : " + error);
    }
}

const getWeather = async (arr) => {
    try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${arr[0]}&longitude=${arr[1]}&current_weather=true&hourly=temperature_2m,weathercode`);
        const data = await res.json();
        console.log(data);
        const weatherData = {
            curTemp: data?.current_weather?.temperature,
            curCode: data?.current_weather?.weathercode,
            temp: data?.hourly?.temperature_2m.slice(0, 10),
            code: data?.hourly?.weathercode.slice(0, 10),
            time: data?.hourly?.time.slice(0, 10)
        }
        console.log("Weather Info :-");
        console.log(weatherData);
        return weatherData;

    } catch (err) {
        console.log("Unable to fetch Weather Information : " + err);
    }
}

function updateImage(code) {
    switch (code) {
        case "Rain": return `icons/rain.svg`;
        case "Clear": return `icons/clear.svg`;
        case "Clouds": return `icons/clouds.svg`;
        case "Thunder": return `icons/thunder.svg`;
        case "Thunder-Rain": return `icons/thunder_rain.svg`;
        case "Moderate-Heavy Rain": return `icons/moderate_heavy_rain.svg`;
        case "Mist": return `icons/mist.svg`;
        case "Snow": return `icons/snow.svg`;
        default: return `icons/no-result.svg`;
    }
}

function upadteHourly(code, temp, time, clas) {
    const curHour = hourly.querySelector(`.h${clas}`);
    const curTime = curHour.querySelector(".time");
    const curTemp = curHour.querySelector(".info .temp");
    const curImage = curHour.querySelector(".image img");

    curImage.src = updateImage(code) || `icons/no-result.svg`;
    curTemp.innerText = temp != null ? temp : "Null";
    if (time && typeof time === "string") {
        curTime.innerText = time.substring(12);
    } else {
        curTime.innerText = "Null";
    }
}

function updateSubTime(weatherData) {
    for (let i = 0; i < 10; i++) {
        upadteHourly(weatherCodeMap[weatherData.code[i]], weatherData.temp[i], weatherData.time[i], i + 1);
    }
}

function updateInfo(weatherData) {
    curDeg.innerText = weatherData.curTemp;
    curInfo.innerText = weatherCodeMap[weatherData.curCode];
    curImage.src = updateImage(weatherCodeMap[weatherData.curCode]);


    updateSubTime(weatherData);
}

const output = document.querySelector(".location");
output.addEventListener("click", () => {
    search.value = "Current Location...";
    curDeg.innerText = "fetching...";
    curInfo.innerText = "fetching...";
    curImage.src = `icons/no-result.svg`;
    updateSubTime(fallbackWeatherData);

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                console.log(position);
                console.log("current location.... ");
                let latitude = position.coords.latitude;
                let longitude = position.coords.longitude;

                const arrCity = [latitude, longitude];
                console.log(arrCity + "  current loaction...");
                const weatherData = await getWeather(arrCity);

                updateInfo(weatherData);
            },
            (error) => {
                console.log("Error loading location of yours....Try again..." + error);
                alert("location's permission denied...")
            }
        );
    } else {
        console.log("Geolocation is not supported in your browser...")
        alert("Geolocation is not supported in your browser...");
    }
});


search.addEventListener("keydown", async (e) => {
    if (e.key == 'Enter') {
        curDeg.innerText = "fetching...";
        curInfo.innerText = "fetching...";
        curImage.src = `icons/no-result.svg`;
        updateSubTime(fallbackWeatherData);

        const city = search.value.trim();
        if (city === "") {
            curImage.src = `icons/no-result.svg`;
            curDeg.innerText = "00.00";
            curInfo.innerText = "Not Available";
            updateSubTime(fallbackWeatherData);
            return;
        }


        try {
            const latLon = await getLatLon(city);

            if (!latLon.results || latLon.results.length == 0) {
                console.log(city + "-> No such city Found ");
                // alert("City not exist");
                curImage.src = `icons/no-result.svg`;
                curDeg.innerText = "00.00";
                curInfo.innerText = "Not Available";
                updateSubTime(fake);
                return;
            }

            let arrInfo = latLon?.results?.[0];
            let arrCity = [arrInfo.latitude, arrInfo.longitude];
            console.log(arrCity);

            const weatherData = await getWeather(arrCity);

            updateInfo(weatherData);

        } catch (er) {
            console.log(er);
            curImage.src = `icons/no-result.svg`;
            curDeg.innerText = "00.00";
            curInfo.innerText = "Not Available";
            updateSubTime(fallbackWeatherData);
            return;
        }
    }
})




