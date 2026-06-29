import React from "react";
import { Link, useOutletContext } from "react-router";
import PropTypes from "prop-types";

function MapButton({ id, mapName, imageUrl }) {
  return (
    <>
      <Link
        id={id}
        className={`relative flex h-25 w-60 items-center justify-center border-2 bg-cover bg-bottom text-xl text-white`}
        style={{
          backgroundImage: `url(${imageUrl})`,
        }}
        to={`/game/${id}`}
      >
        <div
          className={`absolute inset-0 size-full backdrop-brightness-50`}
        ></div>
        <p className={`z-1`}>{mapName}</p>
      </Link>
    </>
  );
}

function ChooseMap() {
  const illustrations = useOutletContext();
  return (
    <div
      className={`flex h-screen flex-col items-center justify-start gap-2 pt-9`}
    >
      <h1 className={`m-5 text-center text-3xl`}>Choose A Map</h1>
      <ul className={`flex h-2/3 flex-col items-center justify-evenly`}>
        {illustrations.map((illustration) => {
          return (
            <li key={illustration.id}>
              <MapButton
                id={illustration.id}
                mapName={illustration.name}
                imageUrl={illustration.resourceUrl}
              />
            </li>
          );
        })}
      </ul>
      <Link
        className={`flex h-10 w-30 items-center justify-center border-2`}
        to={"/"}
      >
        Main Menu
      </Link>
    </div>
  );
}

MapButton.propTypes = {
  id: PropTypes.string,
  mapName: PropTypes.string,
  imageUrl: PropTypes.string,
};

export default ChooseMap;
