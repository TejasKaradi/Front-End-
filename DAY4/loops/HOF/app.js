// HOF

// CASE 1


// function A(){
//     console.log("i am inside a"); 
//     B();
// }

// function B(){
//     console.log("i am inside B");
// }

// A(B);
// WAY2

//  A (function B(){
//     console.log("i am inside B");
//  })

// case 2
// function A(){
//     console.log("i am inside A");

//     function B(){
//         console.log("i am inside B");
// }  return B;
// }

let arr = [2,4,6,8,10,12,14,16];


// arr.forEach(function(item,index){
//     console.log(item*2)
// })
// map() 
let newArr = arr.map(function(item,index){
    return(item*2);
})
console.log(arr);
console.log(newArr);
// filter
let newFilter = addEventListener.filter(function(item,index){
    if(item<5){
        console.log(item);
        return true;
    }
    else{
        return false;
    }
    console.log(newFilter);
})