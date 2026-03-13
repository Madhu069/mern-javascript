// let i = 10;


// do{
//     console.log(i);
//     i++
// }while(i <=10)


//     i=1;
//     while(i <= 10) {
//         console.log(i)
//         i++
//     }
//     for(let i =1; i <=10; i++) {
//         console.log(i)
//     }



//     for(let i =10; ; i++){
//         console.log(i)
//     }



//     let n =10;
//     let factorial = 1;
//     for(let i=1; i<=n; i++){
//         factorial *=i;
//     }
//         console.log(factorial)






      //sum = 0
      

      for(let i =5; i <=1; i++) {
        let toprint =""
        for(let j=5; j <=i; j++){
            toprint +="*  "
      }
      console.log(toprint)
    }


    let products = [
        {
            name:"s20 ultra",
            price:1200000,
            discount:10,
        },
        {
            name:"iphone 12",
            price:130000,
            discount:7,

        },
        { 
            name:"macbook",
            price:300000,
            discount:5,

        }
    ];
    console.log(products);
    let size = products.length;


    for( let i =0; i<size ;i++) {
        products[i] ["discountAmt"] =(products[i].price * products[i].discount)/100;
        products[i] ["Afterdiscount"] =products[i].price - products[i]["discountAmt"];

    }
    console.log(products)



    