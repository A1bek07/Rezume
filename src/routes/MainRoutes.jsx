import React from "react";
import { Route, Routes } from "react-router-dom";
import Obr from "../pages/obr/Obr";
import Home from "../pages/home/Home";
import Projekt from "../pages/projekt/Projekt";
import Contact from "../pages/contact/Contact";

const MainRoutes = () => {
  const routes = [
    {
      link: "/",
      element: <Home />,
    },
    {
      link: "/obr",
      element: <Obr />,
    },
    {
      link: "/pro",
      element: <Projekt />,
    },

    {
      link: "/contact",
      element: <Contact />,
    },
  ];
  return (
    <div>
      <Routes>
        {routes.map((item, idx) => (
          <Route key={idx} path={item.link} element={item.element} />
        ))}
      </Routes>
    </div>
  );
};

export default MainRoutes;
