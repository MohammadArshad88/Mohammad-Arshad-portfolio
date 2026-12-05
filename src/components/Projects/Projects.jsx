import React from "react";

import styles from "./Projects.module.css";

import projects from "../../data/projects.json";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "../../hooks/useReveal";
import { SectionNav } from "../SectionNav/SectionNav";

export const Projects = () => {
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <section className={styles.container} id="projects">
      <Reveal>
        <div className="sectionHead">
          <span className="eyebrow">Projects</span>
          <h2 className="sectionTitle">Things I&apos;ve built</h2>
        </div>
      </Reveal>
      {featured.length > 0 && (
        <div className={styles.featured}>
          {featured.map((project, id) => {
            return (
              <Reveal key={id}>
                <ProjectCard project={project} />
              </Reveal>
            );
          })}
        </div>
      )}
      <div className={styles.projects}>
        {rest.map((project, id) => {
          return (
            <Reveal key={id} delay={(id % 2) * 120}>
              <ProjectCard project={project} />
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
