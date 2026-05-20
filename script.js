let hours = document.getElementById("hour")
let min = document.getElementById("min")
let sec = document.getElementById("sec")
let day = document.querySelector("h2")

function time() {
    hours.textContent = 
    new Date().getHours() < 10 
    ? "0" + new Date().getHours() 
    :new Date().getHours();
    min.textContent = 
    new Date().getMinutes() < 10 
    ? "0" + new Date().getMinutes() 
    :new Date().getMinutes();
    sec.textContent = 
    new Date().getSeconds() < 10 
    ? "0" + new Date().getSeconds() 
    :new Date().getSeconds();
    if(new Date().getHours() >= 12){
        day.textContent = "PM"
    }
    else if(new Date().getHours() < 12){
        day.textContent = "AM"
    }
}

setInterval(time, 1000);