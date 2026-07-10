import React from "react";
import PropTypes from "prop-types";

import { Link, useLoaderData } from "react-router";

import formatMs from "../../util/formatMs";

function Record({ name, time }) {
  return (
    <div className={`flex w-55 justify-between text-lg`}>
      <p>{name}</p>
      <p>{time}</p>
    </div>
  );
}

function LeaderBoard() {
  const records = useLoaderData();
  return (
    <div
      className={`flex h-screen flex-col items-center justify-start gap-2 pt-9`}
    >
      <h1 className={`m-5 text-center text-3xl`}>Leader Board</h1>
      {records ? (
        <ul className={`h-2/3`}>
          {records.map((record) => {
            return (
              <li key={record.id}>
                <Record
                  name={record.player.name}
                  time={formatMs(record.durationMs)}
                />
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={`h-2/3`}>There are no records yet. Be the first one!</p>
      )}
      <Link
        className={`flex h-10 w-30 items-center justify-center border-2`}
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
