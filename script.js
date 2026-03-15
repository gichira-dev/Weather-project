const apiKey = "1981a5c9750a7908d4f16aad349c9477";

function getWeather(){

let city = document.getElementById("cityInput").value;

if(city === ""){
alert("Please enter a city name");
return;
}

let url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)

.then(response => {

if(!response.ok){
throw new Error("City not found");
}

return response.json();

})

.then(data => {

document.getElementById("city").innerText = data.name;

document.getElementById("temperature").innerText =
Math.round(data.main.temp) + "°C";

document.getElementById("description").innerText =
data.weather[0].description;

document.getElementById("humidity").innerText =
"Humidity: " + data.main.humidity + "%";

document.getElementById("wind").innerText =
"Wind: " + data.wind.speed + " km/h";

let iconCode = data.weather[0].icon;

document.getElementById("weatherIcon").src =
`https://openweathermap.org/img/wn/${iconCode}@2x.png`;




let timezone = data.timezone;

let utc = new Date().getTime() + (new Date().getTimezoneOffset()*60000);

let cityTime = new Date(utc + (timezone*1000));

document.getElementById("localTime").innerText =
"Local Time: " + cityTime.toLocaleTimeString();




let weatherMain = data.weather[0].main;

if(weatherMain === "Clear"){
document.body.style.backgroundImage="url(images/sunny.jpg)";
}

else if(weatherMain === "Clouds"){
document.body.style.backgroundImage="url(images/cloudy.jpg)";
}

else if(weatherMain === "Rain"){
document.body.style.backgroundImage="url(images/rain.jpg)";
}

else if(weatherMain === "Snow"){
document.body.style.backgroundImage="url(images/snow.jpg)";
}

else{
document.body.style.backgroundImage="url(images/default.jpg)";
}




getForecast(city);

})

.catch(error => {

alert(error.message);

});

}



function getForecast(city){

let url =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)

.then(response => response.json())

.then(data => {

let container = document.getElementById("forecastContainer");

container.innerHTML = "";

let today = new Date().getDate();

let dailyData = {};

data.list.forEach(item => {

let date = new Date(item.dt * 1000);

let day = date.toLocaleDateString("en-US",{weekday:"short"});

let dayNumber = date.getDate();

if(dayNumber === today) return;

if(!dailyData[day]){

dailyData[day] = {

temps: [],

icon: item.weather[0].icon

};

}

dailyData[day].temps.push(item.main.temp);

});


let count = 0;

for(let day in dailyData){

let temps = dailyData[day].temps;

let max = Math.round(Math.max(...temps));

let min = Math.round(Math.min(...temps));

let icon =
`https://openweathermap.org/img/wn/${dailyData[day].icon}.png`;

container.innerHTML +=

`<div class="forecast-day">

<p>${day}</p>

<img src="${icon}">

<p>${max}° / ${min}°</p>

</div>`;

count++;

if(count === 5) break;

}

});

}





function getLocationWeather(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(function(position){

let lat = position.coords.latitude;

let lon = position.coords.longitude;

let url =
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

fetch(url)

.then(response => response.json())

.then(data => {

document.getElementById("cityInput").value = data.name;

getWeather();

});

});

}

}



window.onload=function(){

getLocationWeather();

}





document.getElementById("cityInput")

.addEventListener("keypress",function(event){

if(event.key==="Enter"){

getWeather();

}

});
