import { createBrowserRouter } from "react-router"
import Home from "../views/Home";
import Info from "../views/info";
import routes from "./routes";

const router = createBrowserRouter ([
    {
        path: routes.home,
        Component: Home
     },
     {
        path: routes.info,
        Component: Info,
     }
]);

export default router;