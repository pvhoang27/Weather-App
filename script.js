const apiKey = "***REMOVED***";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        // Kiểm tra mã lỗi cụ thể
        if(response.status == 404){
            document.querySelector(".error").style.display = "block";
            document.querySelector(".weather").style.display = "none";
        } 
        else if (response.status == 401) {
             alert("Lỗi: API Key chưa được kích hoạt! Bạn vui lòng chờ 15-30 phút sau khi đăng ký nhé.");
        }
        else {
            var data = await response.json();

            // Cập nhật thông tin
            document.querySelector(".city").innerHTML = data.name;
            document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
            document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
            document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

            // Đổi icon
            if(data.weather[0].main == "Clouds"){
                weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1163/1163624.png";
            }
            else if(data.weather[0].main == "Clear"){
                weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/3222/3222800.png";
            }
            else if(data.weather[0].main == "Rain"){
                weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";
            }
            else if(data.weather[0].main == "Drizzle"){
                weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/3076/3076129.png";
            }
            else if(data.weather[0].main == "Mist"){
                weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";
            }

            document.querySelector(".weather").style.display = "block";
            document.querySelector(".error").style.display = "none";
        }
    } catch (error) {
        console.error(error); // In lỗi ra console để kiểm tra
    }
}

searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});