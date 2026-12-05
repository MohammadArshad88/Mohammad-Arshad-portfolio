import React from "react";

import styles from "./Contact.module.css";
import { getImageUrl } from "../../utils";
import { Reveal } from "../../hooks/useReveal";
import { SectionNav } from "../SectionNav/SectionNav";

export const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <Reveal>
        <div className={styles.card}>
          <div className={styles.text}>
            <span className="eyebrow">Contact</span>
            <h2>Let&apos;s build something together</h2>
            <p>Feel free to reach out!</p>
          </div>
          <ul className={styles.links}>
            <li className={styles.link}>
              <img src={getImageUrl("contact/emailIcon.png")} alt="Email icon" />
              <a href="mailto:mdaarshad777@gmail.com">
                mdaarshad777@gmail.com
              </a>
            </li>
            <li className={styles.link}>
              <img
                src={getImageUrl("contact/linkedinIcon.png")}
                alt="LinkedIn icon"
              />
              <a href="https://www.linkedin.com/in/mohammadarshad588">
                linkedin.com/in/mohammadarshad588
              </a>
            </li>
            <li className={styles.link}>
              <img
                src={getImageUrl("contact/githubIcon.png")}
                alt="Github icon"
              />
              <a href="https://github.com/MohammadArshad88">
                github.com/MohammadArshad88
              </a>
            </li>
          </ul>
          <p className={styles.footerNote}>
            © Mohammad Arshad — Designed &amp; built by Mohammad Arshad.
          </p>
        </div>
      </Reveal>
      <SectionNav prev={{ href: "#projects", label: "Projects" }} />
    </footer>
  );
};
