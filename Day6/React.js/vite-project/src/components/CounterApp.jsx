import React,{ useEffect, useState} from "react";


function CounterApp(){
    // state manage
    let [count,setCount]= useState(0);

    // useEffect
    useEffect(function(){
        console.log("i will run after every render");
        alert("hi i am useEffect");
        
    },[count])

    function handleIncrease(){
        setCount(count+1)
    }
    return(
        <div>
            <h1>CounterApp</h1>
            <h3>Counter:{count}</h3>
            <button onClick={handleIncrease}>Increase</button>
        </div>
    )
}

export default CounterApp;