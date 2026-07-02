import React from "react";
import FindCharactersList from "../components/FindCharactersList";
import PropTypes from "prop-types";

export default function PreGame({ characters, onClick }) {
  return (
    <div
      className={`absolute inset-0 flex h-screen w-screen flex-col items-center justify-evenly bg-black text-white`}
    >
      <h1 className={`text-2xl`}>Find These Characters:</h1>
      <FindCharactersList characters={characters} />
      <button
        className={`h-10 w-20 cursor-pointer border-2 text-xl`}
        onClick={onClick}
      >
        Go!
      </button>
    </div>
  );
}

PreGame.propTypes = {
  characters: PropTypes.array, 
  onClick: PropTypes.func
}