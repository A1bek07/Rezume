import React from "react";
import scss from "./Home.module.scss";
import Hero from "../hero/Hero";
import Obr from "../obr/Obr";
import Projekt from "../projekt/Projekt";

const Home = () => {
  return (
    <div>
      <Hero />
      <Obr />
      <Projekt />
    </div>
  );
};

export default Home;
