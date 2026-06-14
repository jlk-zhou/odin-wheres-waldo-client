import React from "react"; 
import MainMenu from "../components/main-menu/MainMenu";
import ChooseMap from "../components/choose-map/ChooseMap";
import Game from "../components/game/Game";
import Result from "../components/result/Result";
import LeaderBoard from "../components/leader-board/LeaderBoard";
import HowTo from "../components/how-to/HowTo";

import Loading from "../components/loading/Loading";
import RootErrorBoundary from "../components/errors/RootErrorBoundary";

import getIllustrations from "../api/getIllustrations";

const routes = [
  {
    path: "/",
    loader: getIllustrations,
    ErrorBoundary: RootErrorBoundary,
    HydrateFallback: Loading,
    Component: MainMenu,
  },
  {
    path: "/choose-map",
    Component: ChooseMap, 
  },
  {
    path: "/game",
    Component: Game, 
  },
  {
    path: "/result",
    Component: Result, 
  },
  {
    path: "/leader-board",
    Component: LeaderBoard, 
  },
  {
    path: "/how-to",
    Component: HowTo, 
  },
];

export default routes;
