// array can be looped through using the classical js for loop or through some other methods discussed below 

const a = [1,2,3,4,5,6,7,8,9]

a.forEach((value,index,array)=>{
  console.log(index,value)
})

let obj ={
  a:1,
  b:2,
  c:3
}

for (const key in obj) {
    if (Object.hasOwnProperty.call(obj, key)) {
        const element = obj[key]; 
        console.log(key, element)
    }
}

for (let value of a) {
  console.log(value)
}