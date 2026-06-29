import React from "react";
import { Link } from "react-router";

function NameForm() {
  return (
    <div className={`m-4 text-center`}>
      <h2 className={`text-2xl`}>New High Score! </h2>
      <form className={`flex flex-col items-center gap-2`} method="POST">
        <label htmlFor="name">
          Please put your name as you would like to appear on the leader board:
        </label>
        <input
          className={`border-2 text-center`}
          type="text"
          id="name"
          name="name"
          placeholder="Player"
        />
        <button
          className={`w-fit cursor-pointer border-2 p-2 text-xl`}
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

function Result() {
  return (
    <div
      className={`flex h-screen flex-col items-center justify-start gap-2 pt-9`}
    >
      <h1 className={`m-5 text-center text-3xl`}>
        You found all the characters!
      </h1>
      <div className={`flex h-2/3 flex-col items-center justify-between`}>
        <div className={`text-center`}>
          <p>Your result: </p>
          <h2 className={`text-2xl`}>00:00:00</h2>
        </div>
        <NameForm />
        <div
          className={`flex flex-col gap-1 text-center *:border-2 *:p-1 *:text-lg`}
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
