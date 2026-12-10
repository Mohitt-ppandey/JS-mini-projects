const dis = document.getElementById("display");

function appendToDisplay(input){
    dis.value += input;
}

function clr(){
    dis.value = "";
}

function calculate(){
    try{
        dis.value = eval(dis.value)
    }catch(e){
        dis.value = dis.value;
    }
}