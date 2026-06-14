import React from "react";
import PropTypes from "prop-types";

import FindTheseCharacters from "./PreGame";
import data from "./data";
import { Link } from "react-router";

function ChooseCharacterButton({ name }) {
  return (
    <>
      <div>{name}</div>
    </>
  );
}

function ChooseCharacterMenu() {
  return (
    <>
      <ul>
        {data.map((character) => {
          return (
            <li key={character.id}>
              <ChooseCharacterButton name={character.name} />
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Game() {
  return (
    <>
      <FindTheseCharacters />
      <div>Game</div>
      <ChooseCharacterMenu />
      <Link to={"/"}>Main Menu</Link>
    </>
  );
}

ChooseCharacterButton.propTypes = {
  name: PropTypes.string, 
}

export default Game;
