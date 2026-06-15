import React from "react";
import PropTypes from "prop-types";

import FindTheseCharacters from "./PreGame";
import data from "./data";
import { Link, useNavigation } from "react-router";
import GlobalLoading from "../loading/Loading";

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
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  console.log(isNavigating); 
  return (
    <>
      {isNavigating ? (
        <GlobalLoading />
      ) : (
        <>
          <FindTheseCharacters />
          <div>Game</div>
          <ChooseCharacterMenu />
          <Link to={"/"}>Main Menu</Link>
        </>
      )}
    </>
  );
}
ChooseCharacterButton.propTypes = {
  name: PropTypes.string,
};

export default Game;
