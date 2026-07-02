import React from "react";
import Result from "../components/Result";
import NewRecordForm from "../components/NewRecordForm";
import PostGameActions from "../components/PostGameActions";

export default function PostGame() {
  return (
    <div
      className={`flex h-screen flex-col items-center justify-start gap-2 pt-9`}
    >
      <h1 className={`m-5 text-center text-3xl`}>
        You found all the characters!
      </h1>
      <div className={`flex h-2/3 flex-col items-center justify-between`}>
        <Result />
        <NewRecordForm />
        <PostGameActions />
      </div>
    </div>
  );
}
