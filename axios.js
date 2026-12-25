const axios = require("axios")  // imported axios and stored in axios variable

var data = axios("https://api.openweathermap.org/data/2.5/weather?q=london&appid=b427b9d711a2debcbe3d1240db21c414")

data.then(function(userdata){
    console.log(userdata.data.weather[0].main)
}).catch(function(errormsg){
    console.log("Couldn't get results")

})