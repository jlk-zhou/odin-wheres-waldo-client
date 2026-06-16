import React from "react";

import { Outlet, useLoaderData, useNavigation } from "react-router";
import GlobalLoading from "../loading/Loading";

function Root() {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  const { records } = useLoaderData();

  return (
    <>{isNavigating ? <GlobalLoading /> : <Outlet context={records} />}</>
  );
}

export default Root;
