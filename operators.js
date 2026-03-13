/**
 * a. Arithematic or Mathematical Operators
 * +,-,*,/,%
 * 1.Increment or Decrement Operators
 * ++,--
 * b.
 */

let a = 10;
let b =10;


let c = a + b;
let d= a - b;
let e = a * b;
let f = a / b;
let g = a % b;


console.log(c)
console.log(d)
console.log(e)
console.log(f)
console.log(g)


//increment and decrement

a = 10;

a = a+1;


a++;
++a;


console.log(a++)
console.log(++a)


//assignment operator

a=10
b=10

a = a+1;
a++
++a
 a +=1;

 a =10
 b ='10'


 //comparison
//compares the value only
 console.log(a < b)
 console.log(a > b)
 console.log(a <= b)
 console.log(a <= b)
 console.log(a == b)
 console.log(a != b)

//compares value with data type
 console.log(a === b)
 console.log(a !== b)
 








 let userName = "Madhu"
let lastName = "Acharya"

const result  = a + b;
console.log(result)




//conditional operator

const age = 20;
const canVote = (age >= 18) ? "Yes" : "No";




//nullish coleashing




//optional chaining

let userobj ={
    name :""
}


//array destructure


const flowers = ["rose", "marygold", "lily"];


let[flower1 ,flower2,flower3] = flowers

console.log(flowers)


let userinfo ={
    fullname : "User name",
    email : "email@123",
    address : "ktm",
    phone :98765236,
    company : "Broadway",
    bio :"gdfhuduyf"

}

const {fullname:userFullname,address,bio} = userinfo

console.log(userFullname,address,bio)

const userinfoobj =userinfo
userinfoobj.fullname ="value update"

console.log(userinfo)

// const jsonstr =JSON.stringify(userinfo)

//const userinfoobj ={...userinfo}

userinfoobj.fullname = "value update"

console.log(userinfo)


//bitwise

// const counter = 10;

// let emailTemplate = 'Dear  $ {userFullname}',
// You have ${counter} notifications.

// console.log(emailTemplate)