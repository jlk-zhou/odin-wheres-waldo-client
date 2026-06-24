import React from "react"; 
import { Link } from "react-router";

function NameForm() {
  return(
    <>
      <p>New High Score!</p>
      <form method="POST">
        <label htmlFor="name">Your Name:</label>
        <input type="text" id="name" name="name" placeholder="Player"/>
        <button type="submit">Submit</button>
        <Link to={"/"}>Main Menu</Link>
      </form>
    </>
  )
}

function Result() {
  return (
    <>
      <h1>You found all the characters!</h1>
      <p>Your result: x seconds</p>
      <NameForm />
    </>
  )
}

export default Result; 