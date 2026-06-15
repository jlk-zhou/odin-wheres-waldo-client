import React from "react"; 
import PropTypes from "prop-types"; 

import { Link } from "react-router";
import records from "./data";

function Record({ name, time }) {
  return (
    <>
      <div>
        <p>{name}</p>
        <p>{time}</p>
      </div>
    </>
  );
}

function LeaderBoard() {
  return (
    <>
      <div>Leader board</div>
      <ul>
        {records.map((record) => {
          return (
            <>
              <li key={record.id}>
                <Record name={record.name} time={record.time} />
              </li>
            </>
          );
        })}
      </ul>
      <Link to={"/"}>Main Menu</Link>
    </>
  );
}

Record.propTypes = {
  name: PropTypes.string, 
  time: PropTypes.string
}

export default LeaderBoard;
