import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout";
import AuthLayout from "../components/AuthLayout";
import Login from "../auth/Login";
import Register from "../auth/Register";
import Details, { detailsLoader } from "../views/Details";
import Home, { postsLoader } from "../views/Home";
import Info from "../views/info";
import routes from "./routes";

const router = createBrowserRouter ([
     {
    path: routes.home,
    Component: Layout,
    children: [
      { path: routes.home, Component: Home, loader: postsLoader },
      { path: routes.details, Component: Details, loader: detailsLoader },
      { path: routes.info, Component: Info },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      { path: "login", Component: Login },
      { path: "register", Component: Register },
    ],
  },
]);


export default router;