// synchronous programming
// console.log("line1");
// console.log("line2");
// console.log("line3");

// asynchronous programming

// console.log("line1");

// setTimeout(function(){
// console.log("line2");
// },4000)

// setTimeout(function(){
// console.log("line3");
// },2000)
// console.log("line4");

// setInterval()

// let timer =0;
// let id=setInterval(function(){
//     timer++;
//     console.log(timer);
//     if(timer==10){
//         clearInterval(id);
//     }

// },1000)

// async await function
// async function dataPrint() {
//     let response = await fetch("https://api.tvmaze.com/search/shows?q=girls")
//     let data = await response.json();
//     return data;
// }
// let movieData = dataPrint();
// console.log(movieData);
// arrow function
let sum = (a,b)=>{
    return(a+b);
}

console.log(sum(4+2));