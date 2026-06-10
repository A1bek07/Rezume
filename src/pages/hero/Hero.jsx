import React from "react";
import scss from "./Hero.module.scss";
import { NavLink } from "react-router-dom";

const Hero = () => {
  return (
    <section className={scss.hero}>
      <div className={scss.content}>
        <h1>Aibek Sagynbekov</h1>

        <p>Frontend Developer</p>

        <div className={scss.buttons}>
          <NavLink to="pro">
            <button className={scss.primary}>Мои проекты</button>
          </NavLink>

          <button className={scss.outline}>Связаться со мной</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
