import PropTypes from "prop-types";

export default function Stopwatch({ totalSeconds }) {
  return (
    <div
      className={`absolute bottom-5 left-4 h-12 w-25 border-2 p-2 text-white`}
    >
      <div className={`absolute inset-0 -z-1 backdrop-brightness-50`}></div>
      <p className={`text-center text-xl`}>
        <span>{String(Math.floor(totalSeconds / 60)).padStart(2, "0")}</span>:
        <span>{String(totalSeconds % 60).padStart(2, "0")}</span>
      </p>
    </div>
  );
}

Stopwatch.propTypes = {
  totalSeconds: PropTypes.number,
  milliseconds: PropTypes.number,
  startStopwatch: PropTypes.func,
};
