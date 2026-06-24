import React from "react";
import { Link } from "react-router";

function HowTo() {
  return (
    <div
      className={`
        h-screen
        flex
        flex-col
        justify-start
        items-center
        gap-2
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
        How To Play
      </h1>
      <p className={`
          w-60
          h-2/3
        `}>
          Try to find the characters within the shortest time possible.
      </p>
      <Link
        className={`
          flex
          justify-center
          items-center
          border-2
          w-30
          h-10
        `}
        to={"/"}
      >
        Main Menu
      </Link>
    </div>
  );
}

export default HowTo;
