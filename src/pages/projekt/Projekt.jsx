import React from "react";
import scss from "./Projekt.module.scss";

const Projekt = () => {
  return (
    <section className={scss.projectSection}>
      <div className={scss.header}>
        <h1>Мои проекты</h1>
        <p>Последние работы и проекты</p>
      </div>

      <div className={scss.container}>
        {/* Первый проект */}
        <div className={scss.card}>
          <div className={scss.imagePlaceholder}>
            <span className={scss.featured}>Featured</span>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZddMTbz5Aj8bw9cypZbbiGbqdfezGKYSjIg&s"
              alt="E-Commerce Platform"
            />
          </div>

          <div className={scss.content}>
            <h3>E-Commerce Platform</h3>

            <p>
              Современная платформа для интернет-магазина с корзиной покупок,
              избранными товарами, системой оплаты и удобной панелью управления.
            </p>

            <div className={scss.tags}>
              <span>React</span>
              <span>Redux</span>
              <span>JavaScript</span>
              <span>SCSS</span>
              <span>HTML</span>
            </div>
          </div>

          <a
            href="https://elektronika-shop.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className={scss.link}
          >
            <button className={scss.btn}>🔗 Подробнее</button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projekt;
