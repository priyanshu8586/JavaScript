// m is map 

const a = [1,2,3,4,5,6,7,8]
console.log(a)
let newarry = a.map((a)=>{
  return a**2
})
console.log(newarry)

const greaterThanSeven = (a)=>{
    if(a>7){
        return true
    }
    return false
}
console.log(a.filter(greaterThanSeven))

let b =[1,2,3,4,5,6]
const red = (a,b) =>{
  return a-b
}

console.log(b.reduce(red))