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
        {/* Биринчи проект */}
        <div className={scss.card}>
          <div className={scss.imagePlaceholder}>
            <span className={scss.featured}>Featured</span>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZddMTbz5Aj8bw9cypZbbiGbqdfezGKYSjIg&s"
              alt=""
            />
          </div>
          <div className={scss.content}>
            <h3>E-Commerce Platform</h3>
            <p>
              Современная платформа для интернет-магазина с корзиной покупок и
              системой оплаты
            </p>
            <div className={scss.tags}>
              <span>React</span>
              <span>Redux</span>
              <span>JavaScript</span>
              <span>CSS</span>
              <span>HTML</span>
            </div>
          </div>
          <button className={scss.btn}>🔗 Подробнее</button>
        </div>
      </div>
    </section>
  );
};

export default Projekt;
