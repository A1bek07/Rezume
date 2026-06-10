import React from "react";
import scss from "./Header.module.scss";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <header className={scss.header}>
        <div className={scss.container}>
          <NavLink to="/">
            <h1 className={scss.logo}> Aibek Sagynbekov</h1>
          </NavLink>

          <nav className={scss.nav}>
            <a href="#" className={scss.active}>
              Обо мне
            </a>
            <NavLink to="/obr">
              <a href="">Образование</a>
            </NavLink>
            <a href="#">Опыт работы</a>
            <NavLink to="/pro">
              <a href="#">Мои проекты</a>
            </NavLink>
            <NavLink to="/contact">
              <a href="#">Контакты</a>
            </NavLink>
          </nav>
        </div>
      </header>
      <hr />
    </div>
  );
};

export default Header;
