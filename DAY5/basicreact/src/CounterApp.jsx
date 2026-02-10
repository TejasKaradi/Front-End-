import React, { useState } from "react";

function CounterApp(){
// UseState hook
let [count,setCount] = useState(0);

    // let count = 0;
    // logic to increase count value
    function handleIncrement(){
        setCount(count+1);
        console.log(count);
    }
    return(
        <div>
       <h1>CounterApp</h1>
       <h3>counter:{count}</h3>
       <button onClick={handleIncrement}>Increment</button>
        </div>
    )
}

export default CounterApp;