const count = document.querySelector("h2");

setInterval(() => {
    let today = Date.now();
let x = new Date(2028 , 0 , 8).getTime();

let remainTime = x-today;

let days = Math.floor((remainTime)/(1000*60*60*24));
remainTime %= (1000*60*60*24);

const hours = Math.floor(remainTime/(1000*60*60));
remainTime %= (1000*60*60);

const minutes = Math.floor(remainTime/(1000*60));
remainTime %= (1000*60);

const seconds = Math.floor(remainTime/(1000));
remainTime %= (1000);

count.textContent = `${days}:Days  ${hours}:Hours  ${minutes}:Minutes  ${seconds}:Seconds`;

}, 1000);
