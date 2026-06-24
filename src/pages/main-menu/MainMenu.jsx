import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router";

function MenuItem({ to, content }) {
  return (
    <Link
      to={to}
      className={`
        flex
        items-center 
        justify-center
        border-2 
        w-50 
        h-15
        text-2xl 
        text-blue-600 
        underline 
        hover:text-blue-800 
        transition-colors 
        duration-200 
      `}
    >
      {content}
    </Link>
  );
}

function MainMenu() {
  return (
    <div
      className={`
        h-screen
        flex 
        pt-15 
        flex-col 
        justify-start 
        items-center 
        gap-5
      `}
    >
      <h1
        className={`
        m-5 
        text-5xl 
        text-center
      `}
      >
        Where&apos;s Waldo?
      </h1>
      <ul
        className={`
        flex 
        flex-col 
        justify-evenly 
        items-center 
        h-1/2
      `}
      >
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
  );
}

MenuItem.propTypes = {
  to: PropTypes.string,
  content: PropTypes.string,
};

export default MainMenu;
