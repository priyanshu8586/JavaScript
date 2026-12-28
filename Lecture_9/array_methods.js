// they are some important array methods in js. some off them are follwing 

let a = [1,2,3,4]
let b = [5,6,7]
let c = [8,9,10,11,12,,13,14,15,16,17,18]
console.log(a.toString());  
console.log(a)// converts an array to a string of comma sepeated value .
console.log(a.join(" and ")); 
console.log(a)// joins all the array elements using a separator 
console.log(a.pop());
console.log(a)// removes last element from the array 
console.log(a.push("priyanshu kumar"));
console.log(a)// add a new elements at the end of the array 
console.log(a.shift());
console.log(a)// removes first element and returns 
console.log(a.unshift("ashok"));
console.log(a)// adds element to the begining returns new array length 
delete a[0];
console.log(a)// array element can be deleted using the delete operatater
console.log(a.concat(b,c));
console.log(a)// used to join arrays to given array
console.log(a.sort());
console.log(a)// sort is used to sort an array alphaletically
console.log(a.splice(2,1,22,33));
console.log(a)//splice can be used to add new item to an array
console.log(a.slice(2,6)); 
console.log(a)// slice out a piece from an array . it creates a new arrays 
console.log(a.reverse());
console.log(a)