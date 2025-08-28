const dis = document.querySelector(".display");
const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");

red.addEventListener("click", () => setSignal("STOP","red"));

yellow.addEventListener("click", () => setSignal("READY","yellow"));

green.addEventListener("click", () => setSignal("GO","green"));

function setSignal(text , color){
    console.log("cicked");
     dis.innerText = text;
    dis.style.backgroundColor = color;

}