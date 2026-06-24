import React from "react";
import PropTypes from "prop-types";

import { Link, useLoaderData } from "react-router";

import formatMs from "../../util/formatMs"; 

function Record({ name, time }) {
  return (
    <div
      className={`
        flex
        justify-between
        w-55
        text-lg
    `}
    >
      <p>{name}</p>
      <p>{time}</p>
    </div>
  );
}

function LeaderBoard() {
  const records = useLoaderData(); 
  return (
    <div
      className={`
      h-screen
      flex
      flex-col
      justify-start
      items-center
      gap-2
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
        Leader Board
      </h1>
      <ul className={`
          h-2/3 
        `}>
        {records.map((record) => {
          return (
            <li key={record.id}>
              <Record name={record.player.name} time={formatMs(record.durationMs)} />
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

Record.propTypes = {
  name: PropTypes.string,
  time: PropTypes.string,
};

export default LeaderBoard;
