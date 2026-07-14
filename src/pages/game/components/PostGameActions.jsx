import React from "react";
import { Link } from "react-router";

export default function PostGameActions() {
  return (
    <div
      className={`flex flex-col gap-1 text-center text-lg text-gray-400 *:border-2 *:p-1 *:transition *:hover:text-white`}
    >
      <Link to={"/leader-board"}>Leader Board</Link>
      <Link to={"/choose-map"}>New Game</Link>
      <Link to={"/"}>Main Menu</Link>
    </div>
  );
}
