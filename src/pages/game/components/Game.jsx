import React from "react";
import PropTypes from "prop-types";

import data from "../data";
import { Link } from "react-router";
import MainGameArea from "./MainGameArea";
import useToggleVisibility from "../hooks/useToggleVisibility";

function ChooseCharacterButton({ name }) {
  return (
    <>
      <div>{name}</div>
    </>
  );
}

function ChooseCharacterMenu({ onClick }) {
  return (
    <>
      <ul>
        {data.map((character) => {
          return (
            <li key={character.id} onClick={onClick}>
              <ChooseCharacterButton name={character.name} />
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Game() {
  const [isCharacterMenuVisible, handleClick] = useToggleVisibility(false);
  return (
    <div className={`
      relative
    `}>
      <MainGameArea onClick={handleClick} />
      {isCharacterMenuVisible && <ChooseCharacterMenu onClick={handleClick}/>}
      <Link to={"/"}>Main Menu</Link>
    </div>
  );
}

ChooseCharacterMenu.propTypes = {
  onClick: PropTypes.func.isRequired
}

ChooseCharacterButton.propTypes = {
  name: PropTypes.string,
};

export default Game;
