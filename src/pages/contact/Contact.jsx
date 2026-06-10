import React from "react";
import scss from "./Contact.module.scss";
import {
  FaPhoneAlt,
  FaTelegramPlane,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section id={scss.contact}>
      <div className="container">
        <div className={scss.contact}>
          <div className={scss.title}>
            <h1>Контакты</h1>
            <p>Свяжитесь со мной</p>
          </div>

          <div className={scss.cards}>
            <a href="tel:+996709837266" className={scss.card}>
              <div className={`${scss.icon} ${scss.phone}`}>
                <FaPhoneAlt />
              </div>

              <div className={scss.info}>
                <span>Телефон</span>
                <h3>+996 709 837 266</h3>
              </div>
            </a>

            <a
              href="https://t.me/A1bek077"
              target="_blank"
              rel="noreferrer"
              className={scss.card}
            >
              <div className={`${scss.icon} ${scss.telegram}`}>
                <FaTelegramPlane />
              </div>

              <div className={scss.info}>
                <span>Telegram</span>
                <h3>@A1bek077</h3>
              </div>
            </a>

            <a
              href="https://instagram.com/sagynbekov_00_"
              target="_blank"
              rel="noreferrer"
              className={scss.card}
            >
              <div className={`${scss.icon} ${scss.instagram}`}>
                <FaInstagram />
              </div>

              <div className={scss.info}>
                <span>Instagram</span>
                <h3>@sagynbekov_00_</h3>
              </div>
            </a>

            <a
              href="https://github.com/A1bek07"
              target="_blank"
              rel="noreferrer"
              className={scss.card}
            >
              <div className={`${scss.icon} ${scss.github}`}>
                <FaGithub />
              </div>

              <div className={scss.info}>
                <span>GitHub</span>
                <h3>@A1bek07</h3>
              </div>
            </a>
          </div>

          <div className={scss.bottomCard}>
            <h2>Готовы начать проект?</h2>

            <p>
              Я Frontend Developer и всегда открыт для новых возможностей,
              сотрудничества и интересных проектов. Свяжитесь со мной любым
              удобным способом, и мы обсудим вашу идею.
            </p>

            <div className={scss.buttons}>
              <a href="tel:+996709837266">
                <button className={scss.callBtn}>Позвонить</button>
              </a>

              <a href="https://t.me/A1bek077" target="_blank" rel="noreferrer">
                <button className={scss.telegramBtn}>
                  Написать в Telegram
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
