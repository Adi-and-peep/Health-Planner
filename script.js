let button=document.getElementById("pressbtn");
let timer=document.getElementById("timer");
let Breaktime=document.getElementById("breakpara");
let head=document.getElementById("header");
let exercise=document.getElementById("exercise");
let exertime=document.getElementById("exertime");
let stat=true;
let time=0;
let con=document.getElementById("con");
con.style.display='none';
let interin=0;

function counttimedown(time){
if(stat===true){
const myInterval=setInterval(function(){
timer.textContent=time;
time--;
if(time==-1 || stat==false){
clearInterval(myInterval);

}



}, 1000);
}
}

exercise.addEventListener('input', function(event){
con.textContent="Your chosen exercise:" + (event.target.value);
con.style.display='block';});

exertime.addEventListener('input', function(event){
time=event.target.value;
interin=event.target.value;

});


button.addEventListener("click", function(){
counttimedown(interin);    
});

Breaktime.addEventListener("click", function(){

    stat=!stat;
    time=timer.textContent;
    if(stat){
counttimedown(time);

    }


});
function calculateBMI() {
    const weightlbs = parseFloat(document.getElementById('weight').value);
    const heightIn = parseFloat(document.getElementById('height').value);
    const resultElement = document.getElementById('result');
    const statementElement = document.getElementById('statement');

    if (isNaN(weightlbs) || isNaN(heightIn) || weightlbs <= 0 || heightIn <= 0) {
        resultElement.textContent = "Invalid Input";
        statementElement.textContent = "";
        return;
    }

    const bmi = ((weightlbs / (heightIn * heightIn)) * 703);

    resultElement.textContent = bmi.toFixed(2);

    let statement = "";
    if (bmi < 18.5) {

        statement = "You are underweight";
        statementElement.style.color = "orange";

    } 
    else if (bmi >= 18.5 && bmi <= 24.9) 
        {
        statement = "You have a normal weight";
        statementElement.style.color = "green";
    } 
    else if (bmi >= 25 && bmi <= 29.9) 
        {
        statement = "You are overweight";
        statementElement.style.color = "orange";
    } 
    else
         {
        statement = "You are obese";
        statementElement.style.color = "red";
    }
    statementElement.textContent = statement;
}