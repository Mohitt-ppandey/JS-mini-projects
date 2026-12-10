const btn = document.querySelector("button");

function calculator(boy , girl){
    let str = (boy + girl).toLowerCase();
    let hash = 0;
    for(let i=0; i<str.length; i++){
        hash = (hash * 31 + str.charCodeAt(i))%101;
    }
    return hash;
}

btn.addEventListener("click" , () =>{
    const boy = document.getElementById("boy").value.trim();
    const girl = document.getElementById("girl").value.trim();

    if(boy ==="" || girl === ""){
        alert("Please Enter both names!");
        return;
    }
    const ans = Number(calculator(boy , girl));
    // console.log(ans);
    const res = document.querySelector("h2");
    res.textContent = `Love Result : ${ans}%`;
})
