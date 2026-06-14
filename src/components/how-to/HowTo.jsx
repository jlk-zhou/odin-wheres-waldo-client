import React from "react"; 
import { Link } from "react-router";

function HowTo() {
  return (
    <>
      <h1>How To Play</h1>
      <p>
        Try to find the characters within the shortest time possible. 
      </p>
      <Link to={"/"}>Main Menu</Link>
    </>
  )
}

export default HowTo; 