import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";
import { Reveal } from "../../hooks/useReveal";
import { SectionNav } from "../SectionNav/SectionNav";

const AgentBot = () => (
  <svg
    className={styles.botSvg}
    viewBox="0 0 96 96"
    role="img"
    aria-label="A small animated agent character"
  >
    <line x1="48" y1="14" x2="48" y2="26" stroke="#7c5cff" strokeWidth="3" strokeLinecap="round" />
    <circle className={styles.botAntenna} cx="48" cy="10" r="5" fill="#22d3ee" />
    <rect x="18" y="26" width="60" height="46" rx="16" fill="#131a33" stroke="#7c5cff" strokeWidth="2" />
    <g className={styles.botEyes} fill="#22d3ee">
      <circle cx="36" cy="46" r="5" />
      <circle cx="60" cy="46" r="5" />
    </g>
    <path d="M38 58 q10 8 20 0" fill="none" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="34" y="76" width="28" height="8" rx="4" fill="#7c5cff" />
  </svg>
);

export const Hero = () => {
  return (
    <section className={styles.container} id="hero">
      <div className={styles.heroRow}>
        <div className={styles.content}>
          <Reveal>
            <p className={styles.eyebrow}>AI Agent &amp; Full-Stack Developer</p>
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
          <img
            src={getImageUrl("hero/Hero.png")}
            alt="Hero image of me"
            className={styles.heroImg}
          />
          <div className={styles.orbit} aria-hidden="true">
            <span className={`${styles.orbitDot} ${styles.orbitDotOne}`} />
            <span className={`${styles.orbitDot} ${styles.orbitDotTwo}`} />
            <span className={`${styles.orbitDot} ${styles.orbitDotThree}`} />
          </div>
          <span className={`${styles.chip} ${styles.chipDesigner}`} aria-hidden="true">
            Designer
          </span>
          <span className={`${styles.chip} ${styles.chipFrontend}`} aria-hidden="true">
            Frontend Developer
          </span>
          <span className={`${styles.chip} ${styles.chipBackend}`} aria-hidden="true">
            Backend Developer
          </span>
          <span className={`${styles.chip} ${styles.chipAgent}`} aria-hidden="true">
            AI Agent Developer
          </span>
          <div className={styles.bot} aria-hidden="true">
            <AgentBot />
          </div>
        </Reveal>
      </div>
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
      <SectionNav next={{ href: "#about", label: "About" }} />
    </section>
  );
};
