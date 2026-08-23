const result = document.getElementById("result");

/*-------------------------------------------------------------------------------------------------------------------------------------------*/

const oneBtn = document.getElementById("one");
const twoBtn = document.getElementById("two");
const threeBtn = document.getElementById("three");
const fourBtn = document.getElementById("four");
const fiveBtn = document.getElementById("five");
const sixBtn = document.getElementById("six");
const sevenBtn = document.getElementById("seven");
const eightBtn = document.getElementById("eight");
const nineBtn = document.getElementById("nine");
const zeroBtn = document.getElementById("zero");

/*-------------------------------------------------------------------------------------------------------------------------------------------*/

const addBtn = document.getElementById("add-btn");
const subBtn = document.getElementById("sub-btn");
const multiplyBtn = document.getElementById("multiply-btn");
const divideBtn = document.getElementById("divide-btn");

const opBtn = document.getElementById("operator");
const clearBtn = document.getElementById("clear");

/*-------------------------------------------------------------------------------------------------------------------------------------------*/

let active1 = 0;
let active2 = 0;
let activeOp = "";

let previousNumber = 0;

/*-------------------------------------------------------------------------------------------------------------------------------------------*/

clearBtn.onclick = () => {
    active1 = 0;
    active2 = 0;
    activeOp = "";
    previousNumber = 0;
    result.innerHTML = "CLEAR";
}

/*-------------------------------------------------------------------------------------------------------------------------------------------*/

oneBtn.onclick = () => {
    if(!previousNumber && !activeOp){
        if(active1>0){
            active1 = active1 + oneBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)
        }
        else{
            active1 = oneBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)           
        }
    }

    else{
        if(active2>0){
            active2 = active2 + oneBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)
        }
        else{
            active2 = oneBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)           
        }
    }

    /*
    if(activeOp == ""){
        active1 = oneBtn.innerHTML;
        result.innerHTML = active1;
        console.log("active 1 = " + active1)
    }
    else{
        active2 = oneBtn.innerHTML;
        result.innerHTML = active2;
        console.log("active 2 = " + active2)
    }*/
    
}


twoBtn.onclick = () => {
    if(!previousNumber && !activeOp){
        if(active1>0){
            active1 = active1 + twoBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)
        }
        else{
            active1 = twoBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)           
        }
    }

    else{
        if(active2>0){
            active2 = active2 + twoBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)
        }
        else{
            active2 = twoBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)           
        }
    }
   
}

threeBtn.onclick = () => {
    if(!previousNumber && !activeOp){
        if(active1>0){
            active1 = active1 + threeBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)
        }
        else{
            active1 = threeBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)           
        }
    }

    else{
        if(active2>0){
            active2 = active2 + threeBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)
        }
        else{
            active2 = threeBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)           
        }
    }
 
}

fourBtn.onclick = () => {
    if(!previousNumber && !activeOp){
        if(active1>0){
            active1 = active1 + fourBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)
        }
        else{
            active1 = fourBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)           
        }
    }

    else{
        if(active2>0){
            active2 = active2 + fourBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)
        }
        else{
            active2 = fourBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)           
        }
    }

}

fiveBtn.onclick = () => {
    if(!previousNumber && !activeOp){
        if(active1>0){
            active1 = active1 + fiveBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)
        }
        else{
            active1 = fiveBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)           
        }
    }

    else{
        if(active2>0){
            active2 = active2 + fiveBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)
        }
        else{
            active2 = fiveBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)           
        }
    }
   
}

sixBtn.onclick = () => {
    if(!previousNumber && !activeOp){
        if(active1>0){
            active1 = active1 + sixBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)
        }
        else{
            active1 = sixBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)           
        }
    }

    else{
        if(active2>0){
            active2 = active2 + sixBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)
        }
        else{
            active2 = sixBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)           
        }
    }
 
}

sevenBtn.onclick = () => {
    if(!previousNumber && !activeOp){
        if(active1>0){
            active1 = active1 + sevenBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)
        }
        else{
            active1 = sevenBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)           
        }
    }

    else{
        if(active2>0){
            active2 = active2 + sevenBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)
        }
        else{
            active2 = sevenBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)           
        }
    }

}

eightBtn.onclick = () => {
    if(!previousNumber && !activeOp){
        if(active1>0){
            active1 = active1 + eightBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)
        }
        else{
            active1 = eightBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)           
        }
    }

    else{
        if(active2>0){
            active2 = active2 + eightBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)
        }
        else{
            active2 = eightBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)           
        }
    }

}

nineBtn.onclick = () => {
    if(!previousNumber && !activeOp){
        if(active1>0){
            active1 = active1 + nineBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)
        }
        else{
            active1 = nineBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)           
        }
    }

    else{
        if(active2>0){
            active2 = active2 + nineBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)
        }
        else{
            active2 = nineBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)           
        }
    }

}

zeroBtn.onclick = () => {
    if(!previousNumber && !activeOp){
        if(active1>0){
            active1 = active1 + zeroBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)
        }
        else{
            active1 = zeroBtn.innerHTML;
            result.innerHTML = active1;
            console.log("active 1 = " + active1)           
        }
    }

    else{
        if(active2>0){
            active2 = active2 + zeroBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)
        }
        else{
            active2 = zeroBtn.innerHTML;
            result.innerHTML = active2;
            console.log("active 2 = " + active2)           
        }
    }
}


/*-------------------------------------------------------------------------------------------------------------------------------------------*/

addBtn.onclick = () => {
    operator();
    active1 = 0;
    active2 = 0;
    activeOp = "add";
  /*  result.innerHTML = activeOp;*/
}

subBtn.onclick = () => {
    operator();
    active1 = 0;
    active2 = 0;
    activeOp = "sub";
   /* result.innerHTML = activeOp;*/
}

multiplyBtn.onclick = () => {
    operator();
    active1 = 0;
    active2 = 0;
    activeOp = "multiply";
   /* result.innerHTML = activeOp;*/
}

divideBtn.onclick = () => {
    operator();
    active1 = 0;
    active2 = 0;
    activeOp = "divide";
/*    result.innerHTML = activeOp;*/
}

opBtn.onclick = () => {
    operator();
}

/*-------------------------------------------------------------------------------------------------------------------------------------------*/

function add(param1, param2){
    let parsedParam1= parseInt(param1);
    let parsedParam2 = parseInt(param2);
    result.innerHTML = parsedParam1 + parsedParam2;
    let rounded = Math.round(result.innerHTML);
    previousNumber = result.innerHTML;
    result.innerHTML = rounded;
    
}

function sub(param1, param2){
    let parsedParam1= parseInt(param1);
    let parsedParam2 = parseInt(param2);
    result.innerHTML = parsedParam1 - parsedParam2;
    let rounded = Math.round(result.innerHTML);
    previousNumber = result.innerHTML;
    result.innerHTML = rounded;
}

function multiply(param1, param2){
    let parsedParam1= parseInt(param1);
    let parsedParam2 = parseInt(param2);
    result.innerHTML = parsedParam1*parsedParam2;
    let rounded = Math.round(result.innerHTML);
    previousNumber = result.innerHTML;
    result.innerHTML = rounded;
}

function divide(param1, param2){
    let parsedParam1= parseInt(param1);
    let parsedParam2 = parseInt(param2);
    result.innerHTML = parsedParam1/parsedParam2;
    let rounded = Math.round(result.innerHTML);
    previousNumber = result.innerHTML;
    result.innerHTML = rounded;
}

/*-------------------------------------------------------------------------------------------------------------------------------------------*/

function operator(param1, param2, operator){

    if(previousNumber>0){
        param1 = previousNumber;
    }

    else{
        param1 = active1;
    }

    param2 = active2;
    operator = activeOp;

    if(operator=="add"){
        add(param1,param2);
        activeOp = "";
    }
    if(operator=="sub"){
        sub(param1,param2);
        activeOp = "";
    }
    if(operator=="multiply"){
        multiply(param1,param2);
        activeOp = "";
    }
    if(operator=="divide"){
        divide(param1,param2);
        activeOp = "";
    }
}