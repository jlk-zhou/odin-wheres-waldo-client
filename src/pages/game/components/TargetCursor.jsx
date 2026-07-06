import PropTypes from "prop-types";
import { RiFocus3Line } from "react-icons/ri";
import { TiTick } from "react-icons/ti";
import { ImCross } from "react-icons/im";

export default function TargetCursor({ target, illustration, foundDisplay }) {
  return (
    <>
      {foundDisplay === "focused" && (
        <RiFocus3Line
          title="focused target"
          className={`absolute -translate-x-1/2 -translate-y-1/2 scale-200 fill-white`}
          style={{
            left: `${(target.x / illustration.widthPx) * 100}%`,
            top: `${(target.y / illustration.heightPx) * 100}%`,
          }}
        />
      )}
      {foundDisplay === true && (
        <TiTick
          title="character found at target"
          className={`absolute -translate-x-1/2 -translate-y-1/2 scale-400 fill-green-700 animate-fade-out`}
          style={{
            left: `${(target.x / illustration.widthPx) * 100}%`,
            top: `${(target.y / illustration.heightPx) * 100}%`,
          }}
        />
      )}
      {foundDisplay === false && (
        <ImCross
          title="character not found at target"
          className={`animate-fade-out absolute -translate-x-1/2 -translate-y-1/2 scale-200 fill-red-700`}
          style={{
            left: `${(target.x / illustration.widthPx) * 100}%`,
            top: `${(target.y / illustration.heightPx) * 100}%`,
          }}
        />
      )}
    </>
  );
}

TargetCursor.propTypes = {
  target: PropTypes.object,
  illustration: PropTypes.object,
  foundDisplay: PropTypes.oneOfType([null, PropTypes.bool, PropTypes.string]),
};
