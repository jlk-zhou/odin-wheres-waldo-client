import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router";

function MenuItem({ to, content }) {
  return (
    <Link
      to={to}
      className={`flex h-15 w-50 items-center justify-center border-2 text-2xl text-blue-600 underline transition-colors duration-200 hover:text-blue-800`}
    >
      {content}
    </Link>
  );
}

function MainMenu() {
  return (
    <div
      className={`flex h-screen flex-col items-center justify-start gap-5 pt-15`}
    >
      <h1 className={`m-5 text-center text-5xl`}>Where&apos;s Waldo?</h1>
      <ul className={`flex h-1/2 flex-col items-center justify-evenly`}>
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
