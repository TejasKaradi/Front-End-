// Loops

// for loop
for(let i=0;i<10;i++){
    console.log(i*i);
}

// for-of loop
let arr = [2,4,6,8,10];

for(let item of arr){
    console.log(item*2)
}

// for-in loop
let obj={
    name:"tejas",
    age:19,
    favColor:"orange",
    location :"Gokak",
}

for(let item in obj){
    console.log(obj[item]);
}