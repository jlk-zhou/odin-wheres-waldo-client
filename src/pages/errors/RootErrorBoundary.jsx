import React from "react";
import { isRouteErrorResponse, Link, useRouteError } from "react-router";

function RootErrorBoundary() {
  let error = useRouteError();
  if (error instanceof Error) {
    console.log(error);
  }
  return (
    <div
      className={`font-orbit flex h-screen w-screen flex-col items-center justify-evenly bg-black text-center text-white`}
    >
      {isRouteErrorResponse(error) ? (
        <div className={`flex h-2/5 flex-col justify-between`}>
          <h1 className={`font-rubik-glitch text-6xl`}>
            {error.status}. &#58;&#40;
          </h1>
          <h2 className={`text-3xl`}>{error.statusText}.</h2>
          <p>{error.data}.</p>
        </div>
      ) : (
        <>
          <div className={`flex h-2/5 flex-col justify-between`}>
            <h1 className={`font-rubik-glitch text-6xl`}>Error. &#58;&#40;</h1>
            <h2 className={`text-2xl`}>Sorry, it&apos;s us.</h2>
            <p>Please let developer know.</p>
          </div>
        </>
      )}
      <Link
        className={`border-2 p-3 text-gray-400 transition hover:text-white`}
        to={"/"}
      >
        Main Menu
      </Link>
    </div>
  );
}

export default RootErrorBoundary;
