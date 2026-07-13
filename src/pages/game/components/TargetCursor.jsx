import PropTypes from "prop-types";
import { AnimatePresence, motion } from "motion/react";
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
      <AnimatePresence>
        {foundDisplay === true && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TiTick
              title="character found at target"
              className={`absolute -translate-x-1/2 -translate-y-1/2 scale-400 fill-green-700`}
              style={{
                left: `${(target.x / illustration.widthPx) * 100}%`,
                top: `${(target.y / illustration.heightPx) * 100}%`,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {foundDisplay === false && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ImCross
              title="character not found at target"
              className={`absolute -translate-x-1/2 -translate-y-1/2 scale-200 fill-red-700`}
              style={{
                left: `${(target.x / illustration.widthPx) * 100}%`,
                top: `${(target.y / illustration.heightPx) * 100}%`,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

TargetCursor.propTypes = {
  target: PropTypes.object,
  illustration: PropTypes.object,
  foundDisplay: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.string,
    (x) => x === null,
  ]),
};
