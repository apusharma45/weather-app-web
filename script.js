let button = document.getElementById("search-icon");
let condition_img = document.getElementById("obostha");
let temp_tag = document.getElementById("temp-text");
let city_tag = document.getElementById("city-name");
let humidity_tag = document.getElementById("humidity-text");
let wind_speed_tag = document.getElementById("wind-speed-text");

let target_city;
let humidity;
let wind_speed;
let condition;
let temp;
const apiKey = "d52e1c6635584c88891185552242902";
let url;

document.getElementById("input").addEventListener("keyup", (event) => {
    if(event.key === "Enter") {
        button.click();
    }
})
button.addEventListener("click", () => {
    target_city = document.getElementById("input").value;
    updateData();
})

const updateData = async () => {
    url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${target_city}&aqi=no`;
    let response = await fetch(url);
    let data = await response.json();
    if(data.error) {
        document.querySelector(".details").style.visibility = "hidden";
    }
    else {
        temp = data.current.temp_c;
        condition = data.current.condition.text;
        wind_speed = data.current.wind_kph;
        humidity = data.current.humidity;

        updateCondition();
        temp_tag.innerText = `${temp} °c`;
        city_tag.innerText = data.location.name;
        humidity_tag.innerText = `${humidity}%`;
        wind_speed_tag.innerText = `${wind_speed} km/h`;
        document.querySelector(".details").style.visibility = "visible";
    }
       
}

const updateCondition = ()=>{ 
     if(condition === "Sunny" || condition === "Clear") {
        condition_img.src = "images/Sunny.png";
     }
     else if(condition === "Partly cloudy" || condition === "Mist") {
        condition_img.src = "images/partly_cloudy.png";
     }
     else if(condition === "Cloudy" || condition === "Overcast") {
        condition_img.src = "images/cloudy.png";
     }
     else if(condition === "Patchy rain nearby" || condition==="drizzle") {
        condition_img.src = "images/drizzle.png";
     }
     else {
        condition_img.src = "";
     }

}