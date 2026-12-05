import React from "react";

import styles from "./ProjectCard.module.css";
import { getImageUrl } from "../../utils";

const AgentGraphic = () => (
  <svg
    className={styles.agentGraphic}
    viewBox="0 0 640 200"
    role="img"
    aria-label="AgentWorks flow: planner, retrieval, executor and reviewer"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <linearGradient id="awFlow" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#7c5cff" />
        <stop offset="55%" stopColor="#4f8cff" />
        <stop offset="100%" stopColor="#22d3ee" />
      </linearGradient>
      <linearGradient id="awNode" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1b2340" />
        <stop offset="100%" stopColor="#0b1026" />
      </linearGradient>
    </defs>
    <g className={styles.flowLine} stroke="url(#awFlow)" strokeWidth="2" fill="none">
      <path d="M118 100 H 202" />
      <path d="M322 100 H 406" />
      <path d="M526 100 H 560" />
    </g>
    <g className={styles.flowPulse} fill="#22d3ee">
      <circle cx="118" cy="100" r="4" />
    </g>
    {[
      { x: 78, label: "Planner", sub: "plans the task" },
      { x: 262, label: "Retrieval", sub: "RAG + citations" },
      { x: 466, label: "Executor", sub: "does the work" },
      { x: 596, label: "Reviewer", sub: "checks & approves", small: true },
    ].map((node) => (
      <g key={node.label} transform={`translate(${node.x} 100)`}>
        <circle r="34" fill="url(#awNode)" stroke="url(#awFlow)" strokeWidth="1.5" />
        <circle r="26" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <text
          className={styles.flowLabel}
          y={node.small ? -52 : 52}
          textAnchor="middle"
        >
          {node.label}
        </text>
        <text
          className={styles.flowSub}
          y={node.small ? -36 : 68}
          textAnchor="middle"
        >
          {node.sub}
        </text>
      </g>
    ))}
    <g className={styles.flowIcon} fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round">
      <path d="M68 92 h20 M68 100 h20 M68 108 h12" />
      <path d="M252 92 h20 M252 100 h20 M252 108 h12" />
      <path d="M456 92 h20 M456 100 h20 M456 108 h12" />
      <path d="M588 94 l12 6 -12 6" />
    </g>
  </svg>
);

export const ProjectCard = ({
  project: { title, imageSrc, description, skills, demo, source, featured },
}) => {
  return (
    <article
      className={`${styles.container} ${featured ? styles.featured : ""}`}
    >
      {featured ? (
        <div className={styles.featuredGraphic}>
          <span className={styles.featuredBadge}>Featured</span>
          <AgentGraphic />
        </div>
      ) : (
        <div className={styles.imageWrap}>
          <img
            src={getImageUrl(imageSrc)}
            alt={`Image of ${title}`}
            className={styles.image}
          />
        </div>
      )}
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.skills}>
          {skills.map((skill, id) => {
            return (
              <li key={id} className={styles.skill}>
                {skill}
              </li>
            );
          })}
        </ul>
        <div className={styles.links}>
          {demo ? (
            <a
              href={demo}
              className={styles.link}
              target="_blank"
              rel="noreferrer"
            >
              Demo →
            </a>
          ) : null}
          <a
            href={source}
            className={styles.link}
            target="_blank"
            rel="noreferrer"
          >
            Source ↗
          </a>
        </div>
      </div>
    </article>
  );
};
