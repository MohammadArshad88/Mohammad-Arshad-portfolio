import React from "react";

import styles from "./ProjectCard.module.css";

/*
 * Each project gets its own header graphic — different layout, shapes,
 * colours and motion per project. No shared flow template is used.
 */

const AgentGraphic = ({ title }) => (
  <svg
    className={styles.graphicSvg}
    viewBox="0 0 640 200"
    role="img"
    aria-label={`${title} — agent core with orbiting stages`}
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <radialGradient id="agentCore" cx="0.5" cy="0.4" r="0.7">
        <stop offset="0%" stopColor="#a78bfa" />
        <stop offset="55%" stopColor="#7c5cff" />
        <stop offset="100%" stopColor="#4c2fd9" />
      </radialGradient>
      <linearGradient id="agentRing" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7c5cff" />
        <stop offset="100%" stopColor="#22d3ee" />
      </linearGradient>
    </defs>
    {/* Two orbit rings spinning slowly around the core */}
    <g className={styles.orbitSpinSlow}>
      <circle
        cx="320"
        cy="100"
        r="86"
        fill="none"
        stroke="url(#agentRing)"
        strokeWidth="1.5"
        strokeDasharray="3 9"
        opacity="0.7"
      />
      <circle cx="320" cy="14" r="4" fill="#22d3ee" />
    </g>
    <g className={styles.orbitSpinFast}>
      <circle
        cx="320"
        cy="100"
        r="62"
        fill="none"
        stroke="#a78bfa"
        strokeWidth="1"
        strokeDasharray="2 7"
        opacity="0.55"
      />
      <circle cx="382" cy="100" r="3" fill="#a78bfa" />
    </g>
    {/* Central agent core */}
    <circle
      className={styles.corePulse}
      cx="320"
      cy="100"
      r="34"
      fill="url(#agentCore)"
      opacity="0.35"
    />
    <circle cx="320" cy="100" r="30" fill="url(#agentCore)" />
    <circle cx="309" cy="96" r="4" fill="#fff" />
    <circle cx="331" cy="96" r="4" fill="#fff" />
    <path
      d="M310 108 q10 7 20 0"
      fill="none"
      stroke="#fff"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* The four stages as satellites on the orbit */}
    <g className={styles.satLabel}>
      <circle cx="260" cy="40" r="9" fill="#7c5cff" />
      <text x="260" y="22" textAnchor="middle">
        Planner
      </text>
    </g>
    <g className={styles.satLabel}>
      <circle cx="380" cy="40" r="9" fill="#4f8cff" />
      <text x="380" y="22" textAnchor="middle">
        Retrieval
      </text>
    </g>
    <g className={styles.satLabel}>
      <circle cx="260" cy="160" r="9" fill="#22d3ee" />
      <text x="260" y="184" textAnchor="middle">
        Executor
      </text>
    </g>
    <g className={styles.satLabel}>
      <circle cx="380" cy="160" r="9" fill="#a78bfa" />
      <text x="380" y="184" textAnchor="middle">
        Reviewer ✓
      </text>
    </g>
  </svg>
);

const FlightGraphic = ({ title }) => (
  <svg
    className={styles.graphicSvg}
    viewBox="0 0 640 200"
    role="img"
    aria-label={`${title} — rising price chart`}
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <linearGradient id="flightBar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#f97316" />
      </linearGradient>
    </defs>
    {/* Chart grid */}
    <g stroke="rgba(255,255,255,0.1)" strokeWidth="1">
      <line x1="60" y1="50" x2="600" y2="50" />
      <line x1="60" y1="90" x2="600" y2="90" />
      <line x1="60" y1="130" x2="600" y2="130" />
    </g>
    <line x1="60" y1="168" x2="600" y2="168" stroke="#f59e0b" strokeWidth="2" />
    {/* Bars, growing up one after another */}
    <g fill="url(#flightBar)">
      <rect className={styles.barGrow} x="92" y="128" width="42" height="40" rx="5" />
      <rect
        className={styles.barGrow}
        x="182"
        y="108"
        width="42"
        height="60"
        rx="5"
        style={{ animationDelay: "0.15s" }}
      />
      <rect
        className={styles.barGrow}
        x="272"
        y="118"
        width="42"
        height="50"
        rx="5"
        style={{ animationDelay: "0.3s" }}
      />
      <rect
        className={styles.barGrow}
        x="362"
        y="88"
        width="42"
        height="80"
        rx="5"
        style={{ animationDelay: "0.45s" }}
      />
      <rect
        className={styles.barGrow}
        x="452"
        y="62"
        width="42"
        height="106"
        rx="5"
        style={{ animationDelay: "0.6s" }}
      />
    </g>
    {/* Trend line drawn over the bars */}
    <polyline
      className={styles.chartDraw}
      points="113,128 203,108 293,118 383,88 473,62 560,44"
      fill="none"
      stroke="#fde68a"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Predicted price point */}
    <circle className={styles.pricePulse} cx="560" cy="44" r="7" fill="#f59e0b" />
    <circle cx="560" cy="44" r="4" fill="#fff7ed" />
    <text className={styles.chartTag} x="600" y="30" textAnchor="end">
      Predicted price
    </text>
  </svg>
);

const LinuxGraphic = ({ title }) => (
  <svg
    className={styles.graphicSvg}
    viewBox="0 0 640 200"
    role="img"
    aria-label={`${title} — terminal window`}
    preserveAspectRatio="xMidYMid slice"
  >
    {/* Terminal window */}
    <rect
      x="80"
      y="24"
      width="480"
      height="152"
      rx="12"
      fill="#0a120d"
      stroke="#22c55e"
      strokeOpacity="0.45"
      strokeWidth="1.5"
    />
    <line
      x1="80"
      y1="52"
      x2="560"
      y2="52"
      stroke="#22c55e"
      strokeOpacity="0.3"
      strokeWidth="1"
    />
    <circle cx="102" cy="38" r="5" fill="#f87171" />
    <circle cx="122" cy="38" r="5" fill="#fbbf24" />
    <circle cx="142" cy="38" r="5" fill="#4ade80" />
    <text className={styles.termTitle} x="320" y="42" textAnchor="middle">
      arshad@linux: ~/config
    </text>
    {/* Typed command, then output lines appearing one by one */}
    <text className={styles.termLine} x="102" y="82">
      $ custom-config --all
    </text>
    <rect
      className={styles.termCursor}
      x="268"
      y="70"
      width="9"
      height="15"
      fill="#4ade80"
    />
    <text className={`${styles.termLine} ${styles.termOut1}`} x="102" y="112">
      &gt; applying system settings...
    </text>
    <text className={`${styles.termLine} ${styles.termOut2}`} x="102" y="142">
      &gt; generating system.iso ✓ done
    </text>
  </svg>
);

const EcoGraphic = ({ title }) => (
  <svg
    className={styles.graphicSvg}
    viewBox="0 0 640 200"
    role="img"
    aria-label={`${title} — species scan`}
    preserveAspectRatio="xMidYMid slice"
  >
    {/* Leaves */}
    <path
      className={styles.leafSway}
      d="M120 150 Q70 110 118 62 Q168 104 120 150 Z"
      fill="#10b981"
      opacity="0.85"
    />
    <path
      d="M520 150 Q480 118 516 84 Q552 116 520 150 Z"
      fill="#34d399"
      opacity="0.7"
    />
    {/* Scan frame around the paw print */}
    <g
      stroke="#34d399"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    >
      <path d="M250 58 v-14 a6 6 0 0 1 6 -6 h14" />
      <path d="M370 38 h14 a6 6 0 0 1 6 6 v14" />
      <path d="M390 142 v14 a6 6 0 0 1 -6 6 h-14" />
      <path d="M270 162 h-14 a6 6 0 0 1 -6 -6 v-14" />
    </g>
    {/* Paw print */}
    <g fill="#34d399">
      <ellipse cx="320" cy="128" rx="26" ry="18" />
      <ellipse cx="290" cy="98" rx="8" ry="11" />
      <ellipse cx="310" cy="89" rx="8" ry="11" />
      <ellipse cx="332" cy="89" rx="8" ry="11" />
      <ellipse cx="351" cy="98" rx="8" ry="11" />
    </g>
    {/* Scan line sweeping down the frame */}
    <rect
      className={styles.scanSweep}
      x="252"
      y="40"
      width="136"
      height="3"
      rx="1.5"
      fill="#a7f3d0"
    />
    <text className={styles.ecoTag} x="320" y="188" textAnchor="middle">
      Species identified ✓
    </text>
  </svg>
);

const CaptureGraphic = ({ title }) => (
  <svg
    className={styles.graphicSvg}
    viewBox="0 0 640 200"
    role="img"
    aria-label={`${title} — face detection viewfinder`}
    preserveAspectRatio="xMidYMid slice"
  >
    {/* REC indicator */}
    <circle className={styles.recBlink} cx="98" cy="42" r="6" fill="#f43f5e" />
    <text className={styles.captureRec} x="112" y="46">
      REC
    </text>
    {/* Viewfinder corner brackets */}
    <g
      stroke="#fb7185"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    >
      <path d="M210 66 v-16 a6 6 0 0 1 6 -6 h16" />
      <path d="M404 44 h16 a6 6 0 0 1 6 6 v16" />
      <path d="M430 134 v16 a6 6 0 0 1 -6 6 h-16" />
      <path d="M236 156 h-16 a6 6 0 0 1 -6 -6 v-16" />
    </g>
    {/* Face silhouette */}
    <circle cx="320" cy="88" r="26" fill="none" stroke="#fda4af" strokeWidth="2.5" />
    <path
      d="M282 152 q10 -26 38 -26 q28 0 38 26"
      fill="none"
      stroke="#fda4af"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Face-detection box */}
    <rect
      x="282"
      y="48"
      width="76"
      height="96"
      rx="6"
      fill="none"
      stroke="#f43f5e"
      strokeWidth="2"
      strokeDasharray="8 5"
    />
    {/* Scan line moving down inside the box */}
    <rect
      className={styles.scanBox}
      x="282"
      y="48"
      width="76"
      height="3"
      fill="#fb7185"
    />
    {/* Crosshair */}
    <g stroke="#fb7185" strokeWidth="1.5">
      <line x1="320" y1="18" x2="320" y2="30" />
      <line x1="320" y1="170" x2="320" y2="182" />
      <line x1="212" y1="100" x2="224" y2="100" />
      <line x1="416" y1="100" x2="428" y2="100" />
    </g>
    <text className={styles.captureTag} x="320" y="192" textAnchor="middle">
      FACE MATCH
    </text>
  </svg>
);

const GRAPHICS = {
  agentworks: AgentGraphic,
  flight: FlightGraphic,
  linux: LinuxGraphic,
  eco: EcoGraphic,
  capture: CaptureGraphic,
};

const GRAPHIC_CLASS = {
  agentworks: "graphicAgent",
  flight: "graphicFlight",
  linux: "graphicLinux",
  eco: "graphicEco",
  capture: "graphicCapture",
};

export const ProjectCard = ({
  project: { title, description, skills, demo, source, featured, graphic },
  reverse = false,
}) => {
  const Graphic = GRAPHICS[graphic] || AgentGraphic;
  const graphicClass = GRAPHIC_CLASS[graphic] || "graphicAgent";
  return (
    <article
      className={`${styles.container} ${featured ? styles.featured : ""} ${reverse ? styles.reverse : ""}`}
    >
      <div
        className={`${styles.graphicWrap} ${styles[graphicClass]}`}
      >
        {featured && <span className={styles.featuredBadge}>Featured</span>}
        <Graphic title={title} />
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
