import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";
import { Reveal } from "../../hooks/useReveal";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <Reveal>
          <p className={styles.eyebrow}>Mohammad Arshad — Portfolio</p>
          <h1 className={styles.title}>
            Hi, I&apos;m <span className={styles.gradient}>Arshad</span>
          </h1>
          <p className={styles.description}>
            I&apos;m a developer with over 2 years of experience in Web
            Technologies and frameworks using Java and Python. I like breaking
            down complex problems into simple codes.
          </p>
          <p className={styles.subNote}>
            Reach out if you&apos;d like to know more!
          </p>
          <div className={styles.actions}>
            <a
              href="mailto:mdaarshad777@gmail.com"
              className={styles.contactBtn}
            >
              Contact Me
            </a>
            <a href="#projects" className={styles.projectsBtn}>
              View Projects →
            </a>
          </div>
        </Reveal>
      </div>
      <Reveal delay={150} className={styles.imageWrap}>
        <div className={styles.imageFrame}>
          <img
            src={getImageUrl("hero/Hero.png")}
            alt="Hero image of me"
            className={styles.heroImg}
          />
        </div>
      </Reveal>
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
      <a href="#about" className={styles.scrollHint} aria-label="Scroll to about">
        <span />
      </a>
    </section>
  );
};
