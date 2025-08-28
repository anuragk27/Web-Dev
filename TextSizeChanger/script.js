const counter = document.getElementById("counter") 
const plus = document.getElementById("plus")
const minus = document.getElementById("minus")
const reset = document.getElementById("reset")

let size = 18

plus.addEventListener("click", ()=> {
    size++;
    counter.style.fontSize = size+"px"
    console.log("clicked",size);
})

minus.addEventListener("click", ()=> {
    if ( size > 18  ) {
        size--;
    }
    counter.style.fontSize = size+"px"
    console.log("clicked",size);
})

reset.addEventListener("click", ()=> {
    size = 18
    counter.style.fontSize = size+"px"
    console.log("clicked",size);
})
