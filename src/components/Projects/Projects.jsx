import React from "react";

import styles from "./Projects.module.css";

import projects from "../../data/projects.json";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "../../hooks/useReveal";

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
            <Reveal key={id} delay={(id % 2) * 120}>
              <ProjectCard project={project} />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};
