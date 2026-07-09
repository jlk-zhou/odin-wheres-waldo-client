import React from "react"; 

export default function NewRecordForm() {
  return (
    <div className={`m-4 text-center`}>
      <h2 className={`text-2xl`}>New High Score! </h2>
      <form className={`flex flex-col items-center gap-2`} method="POST">
        <label htmlFor="name">
          Please put your name as you would like to appear on the leader board:
        </label>
        <input
          className={`border-2 text-center`}
          type="text"
          id="name"
          name="name"
          placeholder="Player"
          required
          maxLength="30"
        />
        <button
          className={`w-fit cursor-pointer border-2 p-2 text-xl`}
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
