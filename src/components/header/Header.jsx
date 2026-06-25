import React from "react";
import scss from "./Header.module.scss";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <>
      <header className={scss.header}>
        <div className={scss.container}>
          <NavLink to="/" className={scss.logoLink}>
            <h1 className={scss.logo}>Aibek Sagynbekov</h1>
          </NavLink>

          <nav className={scss.nav}>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? scss.active : "")}
            >
              Обо мне
            </NavLink>

            <NavLink
              to="/obr"
              className={({ isActive }) => (isActive ? scss.active : "")}
            >
              Образование
            </NavLink>

            <NavLink
              to="/experience"
              className={({ isActive }) => (isActive ? scss.active : "")}
            >
              Опыт работы
            </NavLink>

            <NavLink
              to="/pro"
              className={({ isActive }) => (isActive ? scss.active : "")}
            >
              Мои проекты
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? scss.active : "")}
            >
              Контакты
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
