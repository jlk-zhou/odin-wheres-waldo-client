import React from "react";
import PropTypes from "prop-types";

import FindTheseCharacters from "./PreGame";
import data from "./data";
import { Link } from "react-router";
import useTimeoutVisibility from "./hooks/useTimeoutVisibility";
import MainGameArea from "./MainGameArea";
import useToggleVisibility from "./hooks/useToggleVisibility";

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
  const isInitMessageVisible = useTimeoutVisibility(3000);
  const [isCharacterMenuVisible, handleClick] = useToggleVisibility(false);
  return (
    <>
      {isInitMessageVisible && <FindTheseCharacters />}
      <MainGameArea onClick={handleClick} />
      {isCharacterMenuVisible && <ChooseCharacterMenu onClick={handleClick}/>}
      <Link to={"/"}>Main Menu</Link>
    </>
  );
}

ChooseCharacterMenu.propTypes = {
  onClick: PropTypes.func.isRequired
}

ChooseCharacterButton.propTypes = {
  name: PropTypes.string,
};

export default Game;
