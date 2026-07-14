import React, { useEffect, useState } from "react";
import Result from "../components/Result";
import getRecords from "../../../api/getRecords";
import NewRecordForm from "../components/NewRecordForm";
import PostGameActions from "../components/PostGameActions";
import PropTypes from "prop-types";

export default function PostGame({ totalSeconds, milliseconds }) {
  const durationMs = totalSeconds * 1000 + milliseconds;
  const [newRecord, setNewRecord] = useState(false);

  useEffect(() => {
    async function checkNewRecord(durationMs) {
      const records = await getRecords();
      if (!records || records.length < 10) setNewRecord(true);
      const lastRecord = records.at(9).durationMs;
      if (durationMs < lastRecord) {
        setNewRecord(true);
      }
    }
    checkNewRecord(durationMs);
  }, [durationMs]);

  return (
    <div
      className={`font-orbit flex h-screen flex-col items-center justify-start gap-2 bg-black pt-9 text-white`}
    >
      <h1 className={`m-5 text-center text-3xl`}>
        You found all the characters!
      </h1>
      <div className={`flex h-2/3 flex-col items-center justify-between`}>
        <Result totalSeconds={totalSeconds} milliseconds={milliseconds} />
        {newRecord && <NewRecordForm durationMs={durationMs} />}
        <PostGameActions />
      </div>
    </div>
  );
}

PostGame.propTypes = {
  totalSeconds: PropTypes.number,
  milliseconds: PropTypes.number,
};
