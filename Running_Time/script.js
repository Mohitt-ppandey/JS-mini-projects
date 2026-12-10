const liveTime = document.querySelector("h1");
// let time = new Date();
// liveTime.textContent = time.toLocaleTimeString();

setInterval(() => {
    let time = new Date();
    liveTime.textContent = time.toLocaleString();       
}, 1000);