//const constant can't be change 
//var avoid var as it can cause scoping and hoisting issuse
//let we use it when we need to change the value later

const Username = "Engy";  //قيمه ثابته
let age = 21;             //ممكن تغييرها
let isStudent = true;
let isActive = false;
const country = "Egypt"
const birthYear = 2005;
const gender = "female";
let weight = 59;
   

console.log(Username,age,isStudent,isActive);
//console.log(age);
//console.log(isStudent);
//console.log(isActive);
console.log(country);
console.log(birthYear);

//
age = 25;
isStudent = false;
isActive = true;
console.log(age);
console.log(isStudent);
console.log(isActive);
//
country = "America";
birthYear = 2001;
console.log(country);
console.log(birthYear);

 