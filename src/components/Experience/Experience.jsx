import React from "react";

import styles from "./Experience.module.css";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import { getImageUrl } from "../../utils";
import { Reveal } from "../../hooks/useReveal";
import { SectionNav } from "../SectionNav/SectionNav";

export const Experience = () => {
  return (
    <section className={styles.container} id="experience">
      <Reveal>
        <div className="sectionHead">
          <span className="eyebrow">Experience</span>
          <h2 className="sectionTitle">Skills &amp; work so far</h2>
        </div>
      </Reveal>
      <div className={styles.content}>
        <div className={styles.skills}>
          {skills.map((skill, id) => {
            return (
              <Reveal key={id} delay={(id % 4) * 70}>
                <div className={styles.skill}>
                  <div className={styles.skillImageContainer}>
                    <img src={getImageUrl(skill.imageSrc)} alt={skill.title} />
                  </div>
                  <p>{skill.title}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <ul className={styles.history}>
          {history.map((historyItem, id) => {
            return (
              <Reveal key={id} delay={id * 120}>
                <li className={styles.historyItem}>
                  <img
                    src={getImageUrl(historyItem.imageSrc)}
                    alt={`${historyItem.organisation} Logo`}
                  />
                  <div className={styles.historyItemDetails}>
                    <h3>{`${historyItem.role}, ${historyItem.organisation}`}</h3>
                    <p>{`${historyItem.startDate} - ${historyItem.endDate}`}</p>
                    <ul>
                      {historyItem.experiences.map((experience, id) => {
                        return <li key={id}>{experience}</li>;
                      })}
                    </ul>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
      <SectionNav
        prev={{ href: "#about", label: "About" }}
        next={{ href: "#projects", label: "Projects" }}
      />
    </section>
  );
};
