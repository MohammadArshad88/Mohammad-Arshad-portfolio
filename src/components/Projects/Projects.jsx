import React from "react";

import styles from "./Projects.module.css";

import projects from "../../data/projects.json";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "../../hooks/useReveal";
import { SectionNav } from "../SectionNav/SectionNav";

export const Projects = () => {
  return (
    <section className={styles.container} id="projects">
      <Reveal>
        <div className="sectionHead">
          <span className="eyebrow">Projects</span>
          <h2 className="sectionTitle">Things I&apos;ve built</h2>
        </div>
      </Reveal>
      <div className={styles.projects}>
        {projects.map((project, id) => {
          return (
            <Reveal key={id} delay={120}>
              <ProjectCard project={project} reverse={id % 2 === 1} />
            </Reveal>
          );
        })}
      </div>
      <SectionNav
        prev={{ href: "#experience", label: "Experience" }}
        next={{ href: "#contact", label: "Contact" }}
      />
    </section>
  );
};
