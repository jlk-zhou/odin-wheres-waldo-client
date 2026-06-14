import React from "react"; 
import data from "./data";
import PropTypes from "prop-types"; 

function Character({ name }) {
  return (
    <>
      <div>
        <p>{name}</p>
      </div>
    </>
  );
}

function FindTheseCharacters() {
  return (
    <>
      <h1>Find These Characters:</h1>
      <ul>
        {data.map((character) => {
          return (
            <li key={character.id}>
              <Character name={character.name} />
            </li>
          );
        })}
      </ul>
    </>
  );
}

Character.propTypes = {
  name: PropTypes.string, 
}

export default FindTheseCharacters;
