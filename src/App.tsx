import { memo } from "react";
import { useRoutes } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import Statistic from "./pages/statistic";
import Students from "./pages/students";
import CreateStudent from "./pages/create-student";
import Bookmark from "./pages/bookmark";
import MaleView from "./components/male-view/MaleView";
import FemaleView from "./components/female-view/FemaleView";
import All from "./components/all/All";

const App = () => {
  return useRoutes([
    {
      path: "/",
      element: <Dashboard />,
      children: [
        { index: true, element: <Statistic /> },
        {
          path: "students",
          element: <Students />,
          children: [
            {index:true , element:<All/>},
            { path: "male", element: <MaleView /> },
            { path: "female", element: <FemaleView /> },
          ],
        },
        { path: "create-student", element: <CreateStudent /> },
        { path: "bookmark", element: <Bookmark /> },
      ],
    },
  ]);
};

export default memo(App);
