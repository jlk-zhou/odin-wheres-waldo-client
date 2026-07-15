import React from "react";
import { Link, useOutletContext } from "react-router";
import PropTypes from "prop-types";

function MapButton({ illustrationId, mapName, imageUrl }) {
  return (
    <>
      <Link
        id={illustrationId}
        className={`font-orbit relative flex h-25 w-60 items-center justify-center border-2 bg-cover bg-bottom text-xl text-white transition hover:scale-103 hover:[&_div]:backdrop-brightness-60`}
        style={{
          backgroundImage: `url(${imageUrl})`,
        }}
        to={`/game/${illustrationId}`}
      >
        <div
          className={`absolute inset-0 size-full backdrop-brightness-30 transition`}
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
      className={`flex h-screen flex-col items-center justify-start gap-2 bg-black pt-9`}
    >
      <h1 className={`font-orbit m-5 text-center text-3xl text-white`}>
        Choose A Map
      </h1>
      <ul className={`flex h-2/3 flex-col items-center justify-evenly`}>
        {illustrations.map((illustration) => {
          return (
            <li key={illustration.id}>
              <MapButton
                illustrationId={illustration.id}
                mapName={illustration.name}
                imageUrl={illustration.thumbnail}
              />
            </li>
          );
        })}
      </ul>
      <Link
        className={`font-orbit flex h-10 w-30 items-center justify-center border-2 text-gray-400 transition hover:text-white`}
        to={"/"}
      >
        Main Menu
      </Link>
    </div>
  );
}

MapButton.propTypes = {
  illustrationId: PropTypes.string,
  mapName: PropTypes.string,
  imageUrl: PropTypes.string,
};

export default ChooseMap;
