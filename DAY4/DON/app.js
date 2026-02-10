// let h1=document.getElementById("heading");

// console.log(h1);
// h1.style.color="blue";
// h1.style.fontSize = "50px";
// // let p = document.getElementsByClassName("para");
// // console.log(p);
// // p[0].style.color = "orange";
// // p[1].style.color = "blue";

// let p = document.getElementsByTagName("p");

// console.log(p);

// querySelector()
let h1 = document.querySelector("#heading");
// console.log(h1);
// h1.style.color="red";

// let p = document.querySelector(".para");
// console.log(p);
// let p1 = document.querySelectorAll(".para");
// console.log(p1)
console.log(h1.innerhtml);
h1.innerhtml = "DOM";



let div = document.querySelector("div");
console.log(div.innerHTML);
div.classList.add("box");
console.log(div.innerHTML);
div.classList.remove("box");
div.classList.toggle("box");

// Events

let btn = document.querySelector(".btn");
btn.addEventListener("click",()=>{
    document.body.style.backgroundColor="aqua";
})


let input = document.querySelector(".inp");

input.addEventListener("input",function(event){
    let currentValue = event.target.value;
    console.log(currentValue);
})
