const counter = document.getElementById("counter") 
const plus = document.getElementById("plus")
const minus = document.getElementById("minus")
const reset = document.getElementById("reset")

let count = 0

plus.addEventListener("click", ()=> {
    count++;
    counter.innerText = count
    counter.style.color = "green"
})

minus.addEventListener("click", ()=> {
    if ( count > 0  ) {
        count--;
    }
    counter.innerText = count
    counter.style.color = "red"
})

reset.addEventListener("click", ()=> {
    count = 0
    counter.innerText = count
    counter.style.color = "blue"
})
