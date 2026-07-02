import { useStopwatch } from "react-timer-hook";

export default function Stopwatch({ totalSeconds, milliseconds, startStopwatch }) {
  const { seconds, minutes } = useStopwatch({
    autoStart: true,
    interval: 1000,
  });
  return (
    <div
      className={`absolute bottom-5 left-4 h-12 w-25 border-2 p-2 text-white`}
    >
      <div className={`absolute inset-0 -z-1 backdrop-brightness-50`}></div>
      <p className={`text-center text-xl`}>
        <span>{String(minutes).padStart(2, "0")}</span>:
        <span>{String(seconds).padStart(2, "0")}</span>
      </p>
    </div>
  );
}