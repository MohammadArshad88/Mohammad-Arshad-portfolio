import React from "react";

import styles from "./About.module.css";
import { getImageUrl } from "../../utils";
import { Reveal } from "../../hooks/useReveal";
import { SectionNav } from "../SectionNav/SectionNav";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <Reveal>
        <div className="sectionHead">
          <span className="eyebrow">About</span>
          <h2 className="sectionTitle">
            Building AI agents, backends and clean interfaces
          </h2>
        </div>
      </Reveal>
      <Reveal>
        <p className={styles.intro}>
          I&apos;m a developer who turns complex problems into simple, working
          code — from full-stack web apps to AI agents that plan, retrieve,
          execute and review before they answer.
        </p>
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
                src={getImageUrl("about/agentIcon.svg")}
                alt="Agent icon"
              />
              <div className={styles.aboutItemText}>
                <h3>AI Agent Developer</h3>
                <p>
                  LangGraph agents with RAG, citations and human approval
                  gates, running locally with Ollama — that&apos;s AgentWorks
                </p>
              </div>
            </li>
          </Reveal>
          <Reveal delay={210}>
            <li className={styles.aboutItem}>
              <img
                src={getImageUrl("about/cursorIcon.png")}
                alt="Cursor icon"
              />
              <div className={styles.aboutItemText}>
                <h3>Frontend Developer</h3>
                <p>
                  Responsive React SPAs and optimised sites, including the
                  React chat UI in AgentWorks
                </p>
              </div>
            </li>
          </Reveal>
          <Reveal delay={270}>
            <li className={styles.aboutItem}>
              <img
                src={getImageUrl("about/serverIcon.png")}
                alt="Server icon"
              />
              <div className={styles.aboutItemText}>
                <h3>Backend Developer</h3>
                <p>
                  FastAPI backends and APIs, containerised with Docker and
                  run on Linux
                </p>
              </div>
            </li>
          </Reveal>
          <Reveal delay={330}>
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
      <Reveal delay={120}>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <b>5</b>
            <span>Projects built</span>
          </div>
          <div className={styles.stat}>
            <b>32</b>
            <span>Tests passing in AgentWorks</span>
          </div>
          <div className={styles.stat}>
            <b>2+</b>
            <span>Years of experience</span>
          </div>
          <div className={styles.stat}>
            <b>4</b>
            <span>Agent stages: plan, retrieve, execute, review</span>
          </div>
        </div>
      </Reveal>
      <SectionNav
        prev={{ href: "#hero", label: "Home" }}
        next={{ href: "#experience", label: "Experience" }}
      />
    </section>
  );
};
