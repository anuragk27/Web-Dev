const dark = document.getElementById("dark")
const heading = document.getElementById("heading")

dark.addEventListener("click", ()=> {
    if (document.body.style.backgroundColor == "black"){
        document.body.style.backgroundColor = "white"
        heading.style.color = "black"
        dark.innerText = "Dark Mode"
        dark.style.backgroundColor ="black"
        dark.style.color ="white"
        console.log("Light clicked");
        
    }else{
        document.body.style.backgroundColor = "black"
        heading.style.color = "white"
        dark.innerText = "Light Mode"
        dark.style.backgroundColor ="white"
        dark.style.color ="black"
        console.log("Dark clicked");
    }   
}

)


