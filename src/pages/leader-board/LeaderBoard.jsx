import React from "react";
import PropTypes from "prop-types";

import { Link, useLoaderData } from "react-router";

import formatMs from "../../util/formatMs";

function Record({ name, time }) {
  return (
    <div
      className={`flex w-60 scrollbar-gutter-both items-center justify-between gap-4 border-2 p-3 text-lg sm:w-85 md:w-110 lg:w-140`}
    >
      <p className={`text-center`}>{name}</p>
      <p>{time}</p>
    </div>
  );
}

function LeaderBoard() {
  const records = useLoaderData();
  return (
    <div
      className={`font-orbit flex h-screen flex-col items-center justify-start gap-2 bg-black pt-9 text-white`}
    >
      <h1 className={`m-5 text-center text-3xl`}>Leader Board</h1>
      {records ? (
        <ul className={`flex h-2/3 flex-col gap-3 overflow-auto`}>
          {records.map((record) => {
            return (
              <li
                className={`text-gray-400 first:text-amber-300 nth-2:text-sky-200 nth-3:text-amber-700`}
                key={record.id}
              >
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
        className={`flex h-10 w-30 items-center justify-center border-2 text-gray-400 transition hover:text-white`}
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
