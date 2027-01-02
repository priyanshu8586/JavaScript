let boxes = document.querySelectorAll(".box")

function change(){
  let letter = "0123456789ABCDEF";
  let color = "#"

  for (let i = 0; i < 6; i++) {
    color += letter[Math.floor(Math.random()*16)]
  }
    return color 
}

boxes.forEach(box => {
  box.style.color= change()
  box.style.backgroundColor = change();
})
