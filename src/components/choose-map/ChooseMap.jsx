import React from "react"; 
import { Link, useOutletContext } from "react-router";
import PropTypes from "prop-types";

function MapButton({ mapName }) {
  return (
    <>
      <Link to="/game">{mapName}</Link>
    </>
  );
}

function ChooseMap() {
  const illustrations = useOutletContext();
  return (
    <>
      <h1>Choose Map</h1>
      <ul>
        {illustrations.map((illustration) => {
          return (
            <li key={illustration.id}>
              <MapButton mapName={illustration.name}/>
            </li>
          )
        })}
      </ul>
      <Link to={"/"}>Main Menu</Link>
    </>
  );
}

MapButton.propTypes = {
  mapName: PropTypes.string, 
}

export default ChooseMap;
