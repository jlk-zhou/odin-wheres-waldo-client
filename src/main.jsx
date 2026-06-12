import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router";

import routes from "./routes/Routes"

const router = createBrowserRouter(routes); 
const root = document.getElementById("root"); 

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} fallbackElement={<div>Loading app...</div>} />
);
