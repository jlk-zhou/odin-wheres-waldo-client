import React from "react";
import MainMenu from "./main-menu/MainMenu";
import ChooseMap from "./choose-map/ChooseMap";
import Game from "./game/components/Game";
import Result from "./result/Result";
import LeaderBoard from "./leader-board/LeaderBoard";
import HowTo from "./how-to/HowTo";

import Loading from "./loading/Loading";
import RootErrorBoundary from "./errors/RootErrorBoundary";

import getIllustrations from "../api/getIllustrations";
import getCharacters from "../api/getCharacters";
import Root from "./root/Root";
import getRecords from "../api/getRecords";
import FindTheseCharacters from "./game/components/PreGame";

const routes = [
  {
    path: "/",
    loader: getIllustrations,
    ErrorBoundary: RootErrorBoundary,
    HydrateFallback: Loading,
    Component: Root,
    children: [
      {
        index: true,
        Component: MainMenu,
      },
      {
        path: "/choose-map",
        Component: ChooseMap,
      },
      {
        path: "/pre-game/:illustrationId", 
        loader: getCharacters, 
        Component: FindTheseCharacters, 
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
        loader: getRecords,
        Component: LeaderBoard,
      },
      {
        path: "/how-to",
        Component: HowTo,
      },
    ],
  },
];

export default routes;
