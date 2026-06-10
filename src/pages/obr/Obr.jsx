import React from "react";
import scss from "./Obr.module.scss";

const Obr = () => {
  return (
    <div className={scss.wrapper}>
      <h1 className={scss.mainTitle}>Образование</h1>
      <p className={scss.subTitle}>Мой образовательный путь</p>

      <div className={scss.container}>
        {/* Биринчи карта */}
        <div className={scss.card}>
          <div className={scss.iconBox}>🎓</div>
          <div className={scss.content}>
            <span className={scss.year}>2014-2026</span>
            <h3>Средняя школа "Күрпүлдөк"</h3>
            <p>📍Панфиловский район село Күрпүлдөк</p>
          </div>
        </div>

        {/* Экинчи карта */}
        <div className={scss.card}>
          <div className={scss.iconBox}>🎓</div>
          <div className={scss.content}>
            <span className={scss.year}>2025-2026</span>
            <h3>OKURMEN IT</h3>
            <p>📍 Бишкек</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Obr;
