import React from "react"; 
import { Link } from "react-router";
import PropTypes from "prop-types";

function MapButton({ mapName }) {
  return (
    <>
      <Link to="/game">{mapName}</Link>
    </>
  );
}

function ChooseMap() {
  return (
    <>
      <div>Choose Map</div>
      <ul>
        <li>
          <MapButton mapName={"Map 1"}></MapButton>
        </li>
        <li>
          <MapButton mapName={"Map 2"}></MapButton>
        </li>
        <li>
          <MapButton mapName={"Map 3"}></MapButton>
        </li>
      </ul>
      <Link to={"/"}>Main Menu</Link>
    </>
  );
}

MapButton.propTypes = {
  mapName: PropTypes.string, 
}

export default ChooseMap;
