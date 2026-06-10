import React from "react";
import Header from "./components/header/Header";
import Home from "./pages/home/Home";
import MainRoutes from "./routes/MainRoutes";

const App = () => {
  return (
    <div>
      <Header />
      {/* <Home /> */}
      <MainRoutes />
    </div>
  );
};

export default App;
