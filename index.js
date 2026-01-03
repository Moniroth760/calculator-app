const enter = document.getElementById("enter");

function toDisplay(input){
    enter.value += input;
}

function calculate(){
    try{
        enter.value = eval(enter.value);
    }
    catch(error){
        enter.value = "Error";
    }
}

function clearDisplay(){
    enter.value = "";
}