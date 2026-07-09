import PropTypes from "prop-types";
import React from "react";
export default function Result({ totalSeconds, milliseconds }) {
  return (
    <div className={`text-center`}>
      <p>Your result: </p>
      <h2 className={`text-2xl`}>
        <span>{String(Math.floor(totalSeconds / 60)).padStart(2, "0")}</span>:
        <span>{String(totalSeconds % 60).padStart(2, "0")}</span>:
        <span>{String(milliseconds).slice(0, 2).padStart(2, "0")}</span>
      </h2>
    </div>
  );
}

Result.propTypes = {
  totalSeconds: PropTypes.number,
  milliseconds: PropTypes.number, 
};
