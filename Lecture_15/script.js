let a = 6

function fac(number){
  let arr = Array.from(Array(number+1).keys())
  let c = arr.slice(1,).reduce((a,b)=> a*b )
  return c 
}
fac(a)
console.log( fac(a))