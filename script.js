const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

function appendValue(value){
display.value += value;
}

function clearDisplay(){
display.value="";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
}

function addHistory(text){
let li = document.createElement("li");
li.textContent = text;
historyList.prepend(li);
}

function calculate(){

try{

let expression = display.value;

let result = eval(expression);

addHistory(expression + " = " + result);

display.value = result;

}

catch{

display.value = "Error";

}

}

function sqrt(){

let value = Number(display.value);

let result = Math.sqrt(value);

addHistory("√" + value + " = " + result);

display.value = result;
}

function square(){

let value = Number(display.value);

let result = value * value;

addHistory(value + "² = " + result);

display.value = result;
}

function sin(){

let value = Number(display.value);

let result = Math.sin(value * Math.PI/180);

addHistory("sin(" + value + ") = " + result);

display.value = result;
}

function cos(){

let value = Number(display.value);

let result = Math.cos(value * Math.PI/180);

addHistory("cos(" + value + ") = " + result);

display.value = result;
}

function tan(){

let value = Number(display.value);

let result = Math.tan(value * Math.PI/180);

addHistory("tan(" + value + ") = " + result);

display.value = result;
}

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){
themeBtn.innerHTML="☀️";
}else{
themeBtn.innerHTML="🌙";
}

});