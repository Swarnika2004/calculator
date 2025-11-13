const num = document.querySelectorAll(".number");
const operator = document.querySelectorAll(".operator");
const display = document.querySelector(".display");
const equal = document.querySelector(".equal");
const ac = document.querySelector("#on");
const plus_minus = document.querySelector("#plus-minus");
const percentage = document.querySelector("#percentage");
const clear = document.querySelector("#clear");
const decimal = document.querySelector("#decimal");

let num1 = 0;
let num2 = 0;
let result = 0;
let oper = "";
let count = 0;

num.forEach((item) => {
    item.addEventListener('click', () => {
        display.innerHTML += item.innerHTML
    })
})

operator.forEach((item) => {
    item.addEventListener('click', () => {
        count = 0

        oper = item.innerHTML
        num1 = Number(display.innerHTML)
        console.log("num1", num1)
        console.log("operator", oper)
        display.innerHTML = ''
    })
})

equal.addEventListener('click', () => {
    count = 0
    num2 = Number(display.innerHTML)
    display.innerHTML = ''
    console.log("num2", num2)

    if (oper === '+') {
        result = num1 + num2
        display.innerHTML = result
        num1 = result
        num2 = 0
    }
    else if (oper === '-') {
        result = num1 - num2
        display.innerHTML = result
        num1 = result
        num2 = 0
    }
    else if (oper === 'x') {
        result = num1 * num2
        display.innerHTML = result
        num1 = result
        num2 = 0
    }
    else if (oper === '/') {
        result = num1 / num2
        display.innerHTML = result
        num1 = result
        num2 = 0
    }
})

ac.addEventListener('click', () => {
    display.innerHTML = ''
})

plus_minus.addEventListener('click', () => {
    display.innerHTML *= -1
})

percentage.addEventListener('click', () => {
    display.innerHTML = display.innerHTML / 100
})

decimal.addEventListener('click', () => {
    if (count === 0) {
        display.innerHTML += decimal.innerHTML
        count++
    }
})

clear.addEventListener('click', () => {
    if (display.innerHTML === 'Infinity' || display.innerHTML === '-Infinity'
        || display.innerHTML === 'Error' || display.innerHTML === 'NaN' ||
        display.innerHTML === 'undefined') display.innerHTML = ''
    display.innerHTML = display.innerHTML.slice(0, -1)
})