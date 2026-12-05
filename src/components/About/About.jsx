import React from "react";

import styles from "./About.module.css";
import { getImageUrl } from "../../utils";
import { Reveal } from "../../hooks/useReveal";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <Reveal>
        <div className="sectionHead">
          <span className="eyebrow">About</span>
          <h2 className="sectionTitle">A developer who likes simple code</h2>
        </div>
      </Reveal>
      <div className={styles.content}>
        <Reveal delay={100}>
          <div className={styles.imageFrame}>
            <img
              src={getImageUrl("about/aboutImage.png")}
              alt="Me sitting with a laptop"
              className={styles.aboutImage}
            />
          </div>
        </Reveal>
        <ul className={styles.aboutItems}>
          <Reveal delay={150}>
            <li className={styles.aboutItem}>
              <img
                src={getImageUrl("about/cursorIcon.png")}
                alt="Cursor icon"
              />
              <div className={styles.aboutItemText}>
                <h3>Frontend Developer</h3>
                <p>
                  I&apos;m a frontend developer with experience in building
                  responsive and optimized sites
                </p>
              </div>
            </li>
          </Reveal>
          <Reveal delay={220}>
            <li className={styles.aboutItem}>
              <img
                src={getImageUrl("about/serverIcon.png")}
                alt="Server icon"
              />
              <div className={styles.aboutItemText}>
                <h3>Backend Developer</h3>
                <p>
                  I have experience developing fast and optimised back-end
                  systems and APIs
                </p>
              </div>
            </li>
          </Reveal>
          <Reveal delay={290}>
            <li className={styles.aboutItem}>
              <img src={getImageUrl("about/uiIcon.png")} alt="UI icon" />
              <div className={styles.aboutItemText}>
                <h3>UI Designer</h3>
                <p>
                  I have designed multiple landing pages and have created
                  design systems as well
                </p>
              </div>
            </li>
          </Reveal>
        </ul>
      </div>
    </section>
  );
};
