console.log("priyanshu kumar  ")

let box = document.getElementsByClassName("box")
console.log(box)

box[2].style.backgroundColor = "red"

document.getElementById("redbox").style.backgroundColor = "red"


document.querySelector(".box").style.backgroundColor = "green";

console.log(document.querySelectorAll(".box"))


document.querySelectorAll(".box").forEach(e =>{
    e.style.backgroundColor = "green";
}) 

document.getElementsByTagName
document.getElementsByClassName
document.getElementsByName
