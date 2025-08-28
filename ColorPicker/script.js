const color = document.getElementById("color")
const box = document.querySelector(".box")

color.addEventListener("input",()=>{
    box.style.backgroundColor = color.value;
})






