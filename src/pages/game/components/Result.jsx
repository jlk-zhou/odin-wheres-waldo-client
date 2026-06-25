import React from "react";
import { Link } from "react-router";

function NameForm() {
  return (
    <div className={`text-center m-4`}>
      <h2 className={`text-2xl`}>New High Score! </h2>
      <form className={`flex flex-col items-center gap-2`} method="POST">
        <label htmlFor="name">
          Please put your name as you would like to appear on the leader board:
        </label>
        <input
          className={`text-center border-2`}
          type="text"
          id="name"
          name="name"
          placeholder="Player"
        />
        <button className={`text-xl border-2 w-fit p-2 cursor-pointer`} type="submit">Submit</button>
      </form>
    </div>
  );
}

function Result() {
  return (
    <div
      className={`
      flex
      flex-col
      justify-start
      items-center
      gap-2
      h-screen
      pt-9
    `}
    >
      <h1
        className={`
          m-5
          text-3xl
          text-center
        `}
      >
        You found all the characters!
      </h1>
      <div
        className={`
          flex
          flex-col
          justify-between
          items-center
          h-2/3
        `}
      >
        <div className={`text-center`}>
          <p>Your result: </p>
          <h2 className={`text-2xl`}>00:00:00</h2>
        </div>
        <NameForm />
        <div
          className={`
            flex
            flex-col
            gap-1
            text-center
            *:border-2
            *:p-1
            *:text-lg
          `}
        >
          <Link to={"/leader-board"}>Leader Board</Link>
          <Link to={"/choose-map"}>New Game</Link>
          <Link to={"/"}>Main Menu</Link>
        </div>
      </div>
    </div>
  );
}

export default Result;
