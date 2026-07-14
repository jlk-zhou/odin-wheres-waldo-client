import React from "react";
import { Link } from "react-router";

function HowTo() {
  return (
    <div
      className={`font-orbit flex h-screen flex-col items-center justify-start gap-2 bg-black pt-9 text-white`}
    >
      <h1 className={`m-5 text-center text-3xl`}>How To Play</h1>
      <p className={`h-2/3 w-60 overflow-scroll scrollbar-gutter-stable`}>
        Try to find the characters within the shortest time possible.
      </p>
      <Link
        className={`flex h-10 w-30 items-center justify-center border-2 text-gray-400 transition hover:text-white`}
        to={"/"}
      >
        Main Menu
      </Link>
    </div>
  );
}

export default HowTo;
