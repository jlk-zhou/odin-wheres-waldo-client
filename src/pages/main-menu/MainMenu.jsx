import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router";
import ShapeGrid from "./ShapeGrid";

function MenuItem({ to, content }) {
  return (
    <Link
      to={to}
      className={`flex h-15 w-50 items-center justify-center border-2 text-2xl text-gray-400 transition-colors duration-200 hover:text-white`}
    >
      {content}
    </Link>
  );
}

function MainMenu() {
  return (
    <>
      <ShapeGrid
        speed={0.3}
        squareSize={70}
        direction="diagonal" // up, down, left, right, diagonal
        borderColor="#2F293A"
        hoverFillColor="#222222"
        shape="hexagon" // square, hexagon, circle, triangle
        hoverTrailAmount={0} // number of trailing hovered shapes (0 = no trail)
      />
      <div
        className={`absolute inset-0 flex h-screen flex-col items-center justify-start gap-5 pt-15`}
      >
        <h1 className={`m-5 text-center text-5xl text-gray-300 font-rubik-glitch`}>
          Where&apos;s Waldo?
        </h1>
        <ul className={`flex h-1/2 flex-col items-center justify-evenly font-orbit`}>
          <li>
            <MenuItem to={"/choose-map"} content={"Start Game"} />
          </li>
          <li>
            <MenuItem to={"/leader-board"} content={"Leader Board"} />
          </li>
          <li>
            <MenuItem to={"/how-to"} content={"How To Play"} />
          </li>
        </ul>
      </div>
    </>
  );
}

MenuItem.propTypes = {
  to: PropTypes.string,
  content: PropTypes.string,
};

export default MainMenu;
