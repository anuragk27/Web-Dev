const result = document.getElementById("result")

const equal = document.getElementById("equal")
const del = document.getElementById("del")
const point = document.getElementById("point")

const plus = document.getElementById("plus")
const minus = document.getElementById("minus")
const mul = document.getElementById("mul")
const div = document.getElementById("div")

const zero = document.getElementById("zero")
const one = document.getElementById("one")
const two = document.getElementById("two")
const three = document.getElementById("three")
const four = document.getElementById("four")
const five = document.getElementById("five")
const six = document.getElementById("six")
const seven = document.getElementById("seven")
const eight = document.getElementById("eight")
const nine = document.getElementById("nine")

equal.addEventListener("click", ()=>{
    result.innerText = "="
})
del.addEventListener("click", ()=>{
    result.innerText = "0"
})
point.addEventListener("click", ()=>{
    result.innerText = "."
})


plus.addEventListener("click", ()=>{
    result.innerText = "+"
})
minus.addEventListener("click", ()=>{
    result.innerText = "-"
})
mul.addEventListener("click", ()=>{
    result.innerText = "*"
})
div.addEventListener("click", ()=>{
    result.innerText = "/"
})


zero.addEventListener("click", ()=>{
    result.innerText = "0"
})
one.addEventListener("click", ()=>{
    result.innerText = "1"
})
two.addEventListener("click", ()=>{
    result.innerText = "2"
})
three.addEventListener("click", ()=>{
    result.innerText = "3"
})
four.addEventListener("click", ()=>{
    result.innerText = "4"
})
five.addEventListener("click", ()=>{
    result.innerText = "5"
})
six.addEventListener("click", ()=>{
    result.innerText = "6"
})
seven.addEventListener("click", ()=>{
    result.innerText = "7"
})
eight.addEventListener("click", ()=>{
    result.innerText = "8"
})
nine.addEventListener("click", ()=>{
    result.innerText = "9"
})