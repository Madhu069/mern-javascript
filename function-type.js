// // //custom 
// // //definition
// // const toPrint = (n) => {

// // }
// // toPrint(10)
// // let i = 1
// // if(i<=n){
// //     console.log(i)
// //     i++
// //     toPrint(n)
// // }
// // let i

// const document = [
//     {
//         title: "The Great Gatsby",
//         author: "F. Scott Fitzgerald",
//         section:[
//             {
//             title: "Chapter 1",
//             author: "F. Scott Fitzgerald",
//             section:null
//         },
//         {
//             title: "Chapter 2",
//             author: "F. Scott Fitzgerald",
//             section: [
//                 {
//                 title: "Section 1",
//                 author: "F. Scott Fitzgerald",
//                 section: null
//                 },
//             ]
//         },
//         {
        
//             title: "Chapter 3",
//             author: "F. Scott Fitzgerald",
//            section: [
//             {
//                 title: "Section 1",
//                 author: "F. Scott Fitzgerald",
//                 section: null
//             }
//         ]
    
//         }
//     ]

        
// }
// ]

//     const printDoc = (section, i = 0) => {
//         if(section) {
//             i++;
//             let space = "/t ".repeat(i);
//             for(let section of document){
//                 console.log(space, section.title)
//                 if(document.section){
//                     i++
//                     printDoc(section.section, i ++)
//                 }
//             }
//         }
      
//     }
//     printDocument(section)

const foo =() =>{
    return 1;
}


const bar =(a) =>{
    if(a>0){
        return "positive"
    }else{
    return  "negative"; 
}
}

let result = foo();
const barresult= bar(result);


console.log(result)


// closure callback and promise



// recursive function

function functionName() {
    functionName()
}

//closer function
