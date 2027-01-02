document.querySelector(".box")
document.querySelector(".box").innerHTML 
document.querySelector(".contaner").outerHTML
document.querySelector(".contaner").tagName
document.querySelector(".contaner").nodeName
document.querySelector(".contaner").textContent
document.querySelector(".contaner").hidden
document.querySelector(".contaner").hidden=false
document.querySelector(".box").innerHTML="hay i am a boy "
document.querySelector(".box").innerHTML="hay i am a boy "
document.querySelector(".box").hasAttribute("style")
document.querySelector(".box").getAttribute("style")
document.querySelector(".box").setAttribute("style","display:inline")
document.querySelector(".box").attributes
document.querySelector(".box").removeAttribute("style")
document.designMode='off'
document.querySelector(".box").dataset

let a = document.createElement("div");
      a.innerHTML="i am a good <b> boy </b>"
      a.setAttribute("class","con");
      document.querySelector(".contaner").append(a);

let insert = document.querySelector(".contaner")
insert.insertAdjacentHTML("beforeend" ,  <span>hay ples help me </span>)
document.querySelector(".box").remove()
document.querySelector(".contaner").className
document.querySelector(".contaner").classList
document.querySelector(".contaner").classList.add("priyanshu")
document.querySelector(".contaner").classList.remove("red")
document.querySelector(".contaner").classList.toggle("red")
