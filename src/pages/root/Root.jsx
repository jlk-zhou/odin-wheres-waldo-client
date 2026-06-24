import React from "react";

import { Outlet, useLoaderData, useNavigation } from "react-router";
import GlobalLoading from "../loading/Loading";

function Root() {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  const result = useLoaderData();
  return (
    <>{isNavigating ? <GlobalLoading /> : <Outlet context={result} />}</>
  );
}

export default Root;
