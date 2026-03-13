//string , "",'',`` 
let a="Madhu Acharya"
let b='Madhu Acharya'

//performed string 
let c=`Madhu 
Acharya`
console.log(c)//

console.log(typeof a)
console.log(typeof b)
console.log(typeof c)


//Number
let d= 123;
let e= 1.23;
let f= 1.23e2;
let g= Infinity;   // token=>TTL =>Infinity
let h= NaN;        //=====> 


console.log(typeof d)
console.log(typeof e)
console.log(typeof f)
console.log(typeof g)
console.log(typeof h)


//boolean
let i=true;
let j=false;
console.log(typeof i)
console.log(typeof j)


//null
let k=null;



//undefined (default value) ==>
let l;   //undefined
//after value assignment,


//symbol  least used data type
let m =Symbol('id');
let n = Symbol('id');



//array ===> derived data type
let o=[ "value1", "value2"];
let p = new Array();


//object  /json*
let q={
    key:"value",
    key :"value1"
}
q[m] = "value1",
q[n] = "value2"
console.log(a)
console.log(q[m])
console.log(q[n])

  //user information

  let myProfile ={
    name : "Madhu",
    email :"madhuacharya666@gmail.com",
    phone : 9821911433
  }

  console.log(myProfile['name'])
  console.log(myProfile.email)

  //function
  const r = function() {}
  //const s= ()  ==> {}


  let Shoes ={
     name :" mocha Green",
     price : 5000,
     discount : 20,
     Category : "shoes",
     Description : "ghshds",
     Brand :"Nike",
  }
  console.log(Shoes)



  const data = []  //array
  const data1 = {}  //object

  //json conver
  const dataJsn =JSON.stringify(data)
  console.log(typeof dataJsn)

  const dataConv = JSON.parse(dataJsn)


  
