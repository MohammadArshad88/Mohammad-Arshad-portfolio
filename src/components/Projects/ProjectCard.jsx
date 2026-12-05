import React from "react";

import styles from "./ProjectCard.module.css";

const FLOWS = {
  agentworks: [
    { x: 78, label: "Planner", sub: "plans the task" },
    { x: 262, label: "Retrieval", sub: "RAG + citations" },
    { x: 466, label: "Executor", sub: "does the work" },
    { x: 596, label: "Reviewer", sub: "checks & approves", above: true },
  ],
  flight: [
    { x: 78, label: "Dataset", sub: "flight records" },
    { x: 262, label: "Models", sub: "Linear · Tree · RF · KNN · SVR" },
    { x: 466, label: "Compare", sub: "train & test split" },
    { x: 596, label: "Price", sub: "predicted fare", above: true },
  ],
  linux: [
    { x: 78, label: "Command", sub: "one command" },
    { x: 262, label: "Zenity UI", sub: "pick the options" },
    { x: 466, label: "System config", sub: "applies settings" },
    { x: 596, label: ".iso file", sub: "bootable image", above: true },
  ],
  eco: [
    { x: 78, label: "Upload", sub: "animal photo" },
    { x: 262, label: "Flask app", sub: "receives the photo" },
    { x: 466, label: "Rekognition", sub: "AWS detects species" },
    { x: 596, label: "Species", sub: "info + voice", above: true },
  ],
  capture: [
    { x: 78, label: "Camera", sub: "Kivy app captures" },
    { x: 262, label: "IBM Watson", sub: "gesture & weapon check" },
    { x: 466, label: "Rekognition", sub: "face match vs dataset" },
    { x: 596, label: "SMS alert", sub: "criminal found", above: true },
  ],
};

const FlowGraphic = ({ flow, title }) => {
  const nodes = FLOWS[flow] || FLOWS.agentworks;
  return (
    <svg
      className={styles.flowGraphic}
      viewBox="0 0 640 200"
      role="img"
      aria-label={`${title} flow`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${flow}Flow`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c5cff" />
          <stop offset="55%" stopColor="#4f8cff" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id={`${flow}Node`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b2340" />
          <stop offset="100%" stopColor="#0b1026" />
        </linearGradient>
      </defs>
      <g
        className={styles.flowLine}
        stroke={`url(#${flow}Flow)`}
        strokeWidth="2"
        fill="none"
      >
        <path d="M118 100 H 202" />
        <path d="M322 100 H 406" />
        <path d="M526 100 H 560" />
      </g>
      <g className={styles.flowPulse} fill="#22d3ee">
        <circle cx="118" cy="100" r="4" />
      </g>
      {nodes.map((node) => (
        <g key={node.label} transform={`translate(${node.x} 100)`}>
          <circle
            r="34"
            fill={`url(#${flow}Node)`}
            stroke={`url(#${flow}Flow)`}
            strokeWidth="1.5"
          />
          <circle
            r="26"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
          />
          <text
            className={styles.flowLabel}
            y={node.above ? -52 : 52}
            textAnchor="middle"
          >
            {node.label}
          </text>
          <text
            className={styles.flowSub}
            y={node.above ? -36 : 68}
            textAnchor="middle"
          >
            {node.sub}
          </text>
        </g>
      ))}
      <g
        className={styles.flowIcon}
        fill="none"
        stroke="#a78bfa"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M68 92 h20 M68 100 h20 M68 108 h12" />
        <path d="M252 92 h20 M252 100 h20 M252 108 h12" />
        <path d="M456 92 h20 M456 100 h20 M456 108 h12" />
        <path d="M588 94 l12 6 -12 6" />
      </g>
    </svg>
  );
};

export const ProjectCard = ({
  project: { title, description, skills, demo, source, featured, graphic },
}) => {
  return (
    <article
      className={`${styles.container} ${featured ? styles.featured : ""}`}
    >
      <div
        className={featured ? styles.featuredGraphic : styles.graphicWrap}
      >
        {featured && <span className={styles.featuredBadge}>Featured</span>}
        <FlowGraphic flow={graphic} title={title} />
      </div>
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
