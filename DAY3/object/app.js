let obj = {
    name: "tejas",
    age:25,
    favColor: "white",
    isMale:true,
    location:"Delhi",
    fn: function details(){
       console.log(`my name is ${this.name} and age is${this.age}`);
    },
    info:{
        adress:"New Delhi",
        favMovie:"3 idiots",
    }
}

console.log(obj);
console.log(obj.name);
console.log(obj["favColor"]);

// update my obj
obj.name="tejas karadi",
console.log(obj);
// console.log(obj.details());
console.log(obj.fn());



console.log(obj.info.favMovie);
