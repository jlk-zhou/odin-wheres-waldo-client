import React from "react"; 
import PropTypes from "prop-types";
import { Link } from "react-router";

function MenuItem({ to, content }) {
  return (
    <Link
      to={to}
      className="text-blue-600 hover:text-blue-800 underline transition-colors duration-200"
    >
      {content}
    </Link>
  );
}

function MainMenu() {
  return (
    <>
      <h1>Where&apos;s Waldo?</h1>
      <ul>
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
    </>
  );
}

MenuItem.propTypes = {
  to: PropTypes.string, 
  content: PropTypes.string
}

export default MainMenu;
