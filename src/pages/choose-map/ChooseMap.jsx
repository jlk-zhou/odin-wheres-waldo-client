import React from "react";
import { Link, useOutletContext } from "react-router";
import PropTypes from "prop-types";

function MapButton({ id, mapName, imageUrl }) {
  return (
    <>
      <Link
        id={id}
        className={`
          flex
          justify-center
          items-center
          border-2 
          w-60
          h-25
          text-xl
          text-white
          bg-cover
          bg-bottom
          relative
        `}
        style={{
          backgroundImage: `url(${imageUrl})`,
        }}
        to={`/pre-game/${id}`}
      >
        <div className={`
          absolute
          inset-0
          size-full
          backdrop-brightness-50
        `}>
        </div>
        <p className={`z-1`}>{mapName}</p>
      </Link>
    </>
  );
}

function ChooseMap() {
  const illustrations = useOutletContext();
  return (
    <div
      className={`
      flex
      flex-col
      justify-start
      items-center
      gap-2
      h-screen
      pt-9
    `}
    >
      <h1
        className={`
        m-5
        text-3xl 
        text-center
        `}
      >
        Choose A Map
      </h1>
      <ul
        className={`
          flex
          flex-col
          justify-evenly
          items-center
          h-2/3
        `}
      >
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
        className={`
          flex
          justify-center
          items-center
          border-2
          w-30
          h-10
        `}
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
