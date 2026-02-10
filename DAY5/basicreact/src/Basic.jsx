import React from "react";

function Basic() {
  let num = 123345567;
  let name = "Tejas";
  let arr = [10, 20, 30];
let fruits=["apple"]
  return (
    <div>
      <h1>My number is: {num}</h1>
      <h2>My name is: {name}</h2>
      <h3>My array is: {arr.join(", ")}</h3>
      <ul>
        {
            fruits.map(function(fruit,index){
                return<li key={index}>{fruit}</li>
            })
        }
      </ul>
    </div>
  );
}

export default Basic;
