import React from "react";

function Card(props) {
  return (
    <div style={{ border: "1px solid black", width: "200px", padding: "10px" }}>
      <img src={props.image} alt={props.name} width="100%" />
      <h2>{props.name}</h2>
      <p>{props.description}</p>
      <h3>{props.price}</h3>
    </div>
  );
}

export default Card;


