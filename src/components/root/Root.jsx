import React from "react"; 

import { Outlet, useNavigation } from "react-router";
import GlobalLoading from "../loading/Loading";

function Root() {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  return <>{isNavigating ? <GlobalLoading /> : <Outlet />}</>;
}

export default Root;
