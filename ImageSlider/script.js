const img = document.getElementById("img") 
const next = document.getElementById("next")
const prev = document.getElementById("prev")

const images =[
    "./images/image1.jpg",
    "./images/image2.jpg",
    "./images/image3.jpg",
    "./images/image4.jpg"
]


let index = 0; // starting point

next.addEventListener("click", ()=> {
    index++;
    if (index >= images.length) {
        index = 0; // loop back
    }
    img.src = images[index];
})

prev.addEventListener("click", ()=> {
    index--;
    if (index < 0) {
        index = images.length - 1; // loop back to last
    }
    img.src = images[index];
})

