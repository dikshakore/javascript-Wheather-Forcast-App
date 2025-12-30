var city = document.querySelector('#city')
var btnAction = document.querySelector('#btn-action')
var desc = document.querySelector('#desc')
var temp = document.querySelector('#temp')
var humid = document.querySelector('#humid')
var pressure = document.querySelector('#pressure')

btnAction.addEventListener('click', async () => {

    if (city.value.trim() === "") {
        alert(" Please Enter the city name here!")
        return;
    }

    const apiKey = "83d7b374f9652e4c7c517bebc0ced4c8"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=83d7b374f9652e4c7c517bebc0ced4c8`


    const res = await fetch(url)
    const data = await res.json()

    if (data.cod !== 200) {
        alert(data.message)
        return;
    }

    temp.innerText = data.main.temp + " °C"
    desc.innerText = data.weather[0].description
    humid.innerText = data.main.humidity + " %"
    pressure.innerText = data.main.pressure + " hPa"
})