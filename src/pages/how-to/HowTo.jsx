import React from "react";
import { Link } from "react-router";

function HowTo() {
  return (
    <div
      className={`font-orbit flex h-screen flex-col items-center justify-start gap-2 bg-black pt-9 text-white`}
    >
      <h1 className={`m-5 text-center text-3xl`}>How To Play</h1>
      <div className={`h-2/3 w-60 scrollbar-gutter-stable overflow-scroll sm:w-85 md:w-110 lg:w-140 flex flex-col gap-5`}>
        <p>Try to find all characters from the crowd as quickly as possible!</p>
        <p>
          Each map features 10 characters and three will be chosen randomly for
          each game.
        </p>
        <p>
          After choosing your map, you will be told which three characters to
          find for this round. Click on the map where you think you&apos;ve
          found a character, then click on that character&apos;s icon from the
          dropdown menu that appears after. You&apos;ll know if you are correct
          or not.
        </p>
        <p> Repeat until you&apos;ve found all three characters. Good luck!</p>
      </div>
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
