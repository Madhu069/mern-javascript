// //generators
//   function* genId() {
//     let i = 1;
//     while(i<=3) {
//         yield i++;
//     }
//   }


//   const id = genId();
//   console.log(id.next().value)
//   console.log(id.next().value)
//   console.log(id.next().value)
//   console.log(id.next().value)
//   console.log(id.next().value)




  //


  const  fun1 =(cb)=>{
    console.log("fun1")
    cb()
  }

  const  fun2 =()=>{
    console.log("fun2")
    
  }
  const fun3 =(cb)=>{
    console.log("fun3")
    cb()
  }

  fun1(fun2)
  fun3(fun2)
  
  
  
  