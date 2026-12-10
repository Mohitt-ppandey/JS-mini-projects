const count = document.querySelector("span");
const btn1 = document.getElementById("btn1");
let ans = 0;
btn1.addEventListener("click" , () => {
    ans++;
    count.textContent = ans;
    console.log(ans);
})
const btn2 = document.getElementById("btn2");
btn2.addEventListener("click" , () => {
    if(ans == 0) return; 
    ans--;
    count.textContent = ans;
    console.log(ans);
    
})