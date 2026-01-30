const display=document.getElementById("display");

function valueInCal(input){
    display.value+=input
}

function clearAll(input){
    display.value="";
}

function totalResult(input){
    try{
        display.value=eval(display.value);
    }
    catch{
        display.value="error";
    }
}
function clearLastElement(){
    display.value=display.value.slice(0,-1);
}