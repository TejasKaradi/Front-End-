// function details(){
//     this.name="tejas";
//     this.age="19";

// }

function details(naam,umar){
    this.name=naam;
    this.age=umar;
    this.description = function(){
        return(`my name is ${this.name} and age is ${this.age}`)
    }

}

let user = new details("tejas",19);
let user1 = new details("priya",24);
console.log(user);
console.log(user1);