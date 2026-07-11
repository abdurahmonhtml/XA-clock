const hours = document.getElementById("hour");
const minutes = document.getElementById("min");
const seconds = document.getElementById("sec");
const period = document.getElementById("period");

function time() {
    const now = new Date();
    const hour24 = now.getHours();
    const hour12 = hour24 % 12 || 12;

    hours.textContent = String(hour12).padStart(2, "0");
    minutes.textContent = String(now.getMinutes()).padStart(2, "0");
    seconds.textContent = String(now.getSeconds()).padStart(2, "0");
    period.textContent = hour24 >= 12 ? "PM" : "AM";
}

time();
setInterval(time, 1000);
