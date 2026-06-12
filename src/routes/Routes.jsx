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
    Component: MainMenu,
    HydrateFallback: Loading,
  },
  {
    path: "/choose-map",
    element: <ChooseMap />,
  },
  {
    path: "/game",
    element: <Game />,
  },
  {
    path: "/result",
    element: <Result />,
  },
  {
    path: "/leader-board",
    element: <LeaderBoard />,
  },
  {
    path: "/how-to",
    element: <HowTo />,
  },
];

export default routes;
