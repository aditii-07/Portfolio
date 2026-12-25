"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Upload,
  Check,
  LayoutGrid,
  SlidersHorizontal,
  Sun,
  Moon,
  Sparkles,
  Code2,
  Heart,
  Coffee,
  Star,
} from "lucide-react";

const PROJECTS = [
  {
    id: "insyte",
    title: "Insyte",
    stack: "Python • FastAPI • MongoDB • Scikit-Learn • NLP • HTML5 • CSS3 • JavaScript",
    description:
      "AI-powered e-commerce analytics platform featuring personalized recommendations, customer behavior analysis, NLP-based sentiment classification, and predictive risk assessment.",
    github: "https://github.com/aditii-07/Insyte",
    demo: null,
    tag: "Full-Stack / AI & Analytics",
    accent: "#B8A6DB",
  },
  {
    id: "contractlens",
    title: "ContractLens",
    stack: "Python • PyTorch • DistilBERT • Hugging Face Transformers • PyMuPDF • Streamlit",
    description:
      "AI-powered contract analysis using fine-tuned DistilBERT for 15-category clause classification, preliminary risk insights, and automated PDF report generation.",
    github: "https://github.com/aditii-07/ContractLens",
    demo: "https://contractlens-csvqqnjtdpl7ptkydao7wq.streamlit.app/",
    tag: "NLP / AI",
    accent: "#DA8AA7",
  },
  {
    id: "galaxy-compass",
    title: "Galaxy Compass",
    stack: "Python • Flask • Groq API • HTML5 • CSS3 • JavaScript",
    description:
      "AI-powered Samsung smartphone recommendation platform featuring preference-based ranking, interactive quizzes, personalized product discovery, and upgrade recommendations across 47 devices.",
    github: "https://github.com/aditii-07/Samsung-recommendation",
    demo: "https://samsung-recommendation.onrender.com/",
    tag: "Full-Stack / AI",
    accent: "#E3A33B",
  },
  {
    id: "signsight",
    title: "SignSight",
    stack: "Python • TensorFlow • Keras • CNN • Streamlit • NumPy • Matplotlib",
    description:
      "Custom CNN-based traffic sign classification system trained on GTSRB, recognizing 43 categories through an interactive Streamlit image prediction interface.",
    github: "https://github.com/aditii-07/SignSight",
    demo: "https://signsight-7jsatq7drf9jldeubtuqky.streamlit.app/",
    tag: "Machine Learning / Computer Vision",
    accent: "#C87A65",
  },
  {
    id: "ecosort",
    title: "EcoSort",
    stack: "Python • PyTorch • Torchvision • ResNet-18 • Transfer Learning • Jupyter Notebook",
    description:
      "Transfer learning-based waste classification system categorizing 12 waste classes, comparing neural network architectures, and mapping predictions to appropriate disposal categories.",
    github: "https://github.com/aditii-07/EcoSort",
    demo: null,
    tag: "Machine Learning / Computer Vision",
    accent: "#B8A6DB",
  },
  {
    id: "helio",
    title: "Helio",
    stack: "Python • Deep Learning • Computer Vision",
    description:
      "Machine learning-based solar panel defect detection project exploring automated visual inspection and identification of potential panel damage.",
    github: "https://github.com/aditii-07/Helio",
    demo: null,
    tag: "Machine Learning / Computer Vision",
    accent: "#E3A33B",
  },
];

const SKILL_COLUMNS = [
  [
    {
      title: "Languages",
      items: ["Java", "Python", "C/cpp"],
      accent: "#B8A6DB",
    },
    {
      title: "Databases",
      items: ["MySQL", "Oracle Database"],
      accent: "#C87A65",
    },
  ],
  [
    {
      title: "Other",
      items: [
        "REST APIs",
        "HTML5",
        "CSS3",
        "Power BI",
        "Microsoft Excel",
        "Machine Learning",
        "Data Analysis",
      ],
      accent: "#DA8AA7",
    },
  ],
  [
    {
      title: "Tools",
      items: ["VS Code", "Git", "GitHub", "Postman", "Google Colab", "Canva"],
      accent: "#E3A33B",
    },
  ],
];

const HOBBY_COLUMNS = [
  [
    {
      title: "Hackathons",
      text: "Brainstorming, collaborating, and building fast under a ticking clock.",
      accent: "#B8A6DB",
    },
    {
      title: "Volunteering",
      text: "Contributing to causes that matter and being part of something bigger.",
      accent: "#DA8AA7",
    },
  ],
  [
    {
      title: "Reading",
      text: "An avid reader who loves getting absorbed in a good book.",
      accent: "#C87A65",
    },
    {
      title: "Aesthetics",
      text: "Drawn to creative, well-crafted, and thoughtfully designed things.",
      accent: "#E3A33B",
    },
  ],
  [
    {
      title: "Puzzles",
      text: "Happy to get lost cracking brain teasers and tricky problems.",
      accent: "#B8A6DB",
    },
    {
      title: "Badminton",
      text: "Off-screen, usually on the court and up for a good game.",
      accent: "#DA8AA7",
    },
  ],
];

const NAV_ITEMS = [
  { id: "home", label: "home", color: "#B8A6DB" },
  { id: "about-me", label: "about-me", color: "#DA8AA7" },
  { id: "projects", label: "projects", color: "#C87A65" },
  { id: "skills", label: "skills", color: "#E3A33B" },
  { id: "beyond-the-code", label: "beyond", color: "#B8A6DB" },
  { id: "contacts", label: "contacts", color: "#C87A65" },
];

function ProjectArtwork({ id, accent = "#B8A6DB" }) {
  if (id === "insyte") {
    return (
      <svg viewBox="0 0 260 110" className="w-full h-full" fill="none" aria-hidden="true">
        <line x1="28" y1="88" x2="232" y2="88" stroke="var(--lead)" strokeWidth="1.5" strokeOpacity="0.45" />
        <line x1="28" y1="62" x2="232" y2="62" stroke="var(--lead)" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="3 4" />
        <line x1="28" y1="36" x2="232" y2="36" stroke="var(--lead)" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="3 4" />
        <rect x="44" y="64" width="18" height="24" rx="2" fill={accent} fillOpacity="0.4" stroke="var(--lead)" strokeWidth="1.2" />
        <rect x="76" y="48" width="18" height="40" rx="2" fill={accent} fillOpacity="0.6" stroke="var(--lead)" strokeWidth="1.2" />
        <rect x="108" y="56" width="18" height="32" rx="2" fill={accent} fillOpacity="0.45" stroke="var(--lead)" strokeWidth="1.2" />
        <rect x="140" y="34" width="18" height="54" rx="2" fill={accent} fillOpacity="0.75" stroke="var(--lead)" strokeWidth="1.2" />
        <rect x="172" y="44" width="18" height="44" rx="2" fill={accent} fillOpacity="0.5" stroke="var(--lead)" strokeWidth="1.2" />
        <rect x="204" y="24" width="18" height="64" rx="2" fill={accent} fillOpacity="0.9" stroke="var(--lead)" strokeWidth="1.2" />
        <path
          d="M53 56 L85 38 L117 48 L149 26 L181 36 L213 16"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="53" cy="56" r="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
        <circle cx="85" cy="38" r="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
        <circle cx="117" cy="48" r="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
        <circle cx="149" cy="26" r="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
        <circle cx="181" cy="36" r="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.8" />
        <circle cx="213" cy="16" r="3.5" fill={accent} stroke="var(--ink)" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === "contractlens") {
    return (
      <svg viewBox="0 0 260 110" className="w-full h-full" fill="none" aria-hidden="true">
        <rect x="76" y="14" width="76" height="84" rx="4" fill="var(--surface)" stroke="var(--lead)" strokeWidth="1.6" />
        <line x1="90" y1="30" x2="136" y2="30" stroke="var(--lead)" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.55" />
        <rect x="88" y="40" width="52" height="7" rx="2" fill={accent} fillOpacity="0.7" />
        <line x1="90" y1="56" x2="134" y2="56" stroke="var(--lead)" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.35" />
        <rect x="88" y="64" width="44" height="7" rx="2" fill="var(--amber)" fillOpacity="0.55" />
        <line x1="90" y1="80" x2="128" y2="80" stroke="var(--lead)" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.35" />
        <circle cx="152" cy="54" r="24" fill="var(--surface)" fillOpacity="0.88" stroke="var(--ink)" strokeWidth="2.2" />
        <circle cx="152" cy="54" r="17" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="169" y1="71" x2="188" y2="90" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M144 54 L150 60 L161 48" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (id === "galaxy-compass") {
    return (
      <svg viewBox="0 0 260 110" className="w-full h-full" fill="none" aria-hidden="true">
        <circle cx="130" cy="55" r="42" stroke="var(--lead)" strokeWidth="1.2" strokeOpacity="0.35" strokeDasharray="4 4" />
        <circle cx="130" cy="55" r="30" fill="var(--surface)" fillOpacity="0.65" stroke="var(--lead)" strokeWidth="1.8" />
        <line x1="130" y1="8" x2="130" y2="18" stroke="var(--lead)" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="130" y1="92" x2="130" y2="102" stroke="var(--lead)" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="82" y1="55" x2="92" y2="55" stroke="var(--lead)" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="168" y1="55" x2="178" y2="55" stroke="var(--lead)" strokeWidth="1.8" strokeLinecap="round" />
        <polygon points="148,37 134,59 126,51" fill={accent} stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points="112,73 126,51 134,59" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="130" cy="55" r="3.5" fill="var(--ink)" />
        <circle cx="64" cy="30" r="3" fill={accent} />
        <circle cx="198" cy="28" r="2.5" fill="var(--lavender)" />
        <circle cx="192" cy="82" r="3.5" fill="var(--rose)" fillOpacity="0.8" />
        <rect x="44" y="66" width="22" height="30" rx="3" fill="var(--surface)" stroke="var(--lead)" strokeWidth="1.4" />
        <rect x="48" y="71" width="14" height="18" rx="1" fill={accent} fillOpacity="0.35" />
      </svg>
    );
  }

  if (id === "signsight") {
    return (
      <svg viewBox="0 0 260 110" className="w-full h-full" fill="none" aria-hidden="true">
        <path d="M84 22 H72 V34" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M176 22 H188 V34" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M84 90 H72 V78" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M176 90 H188 V78" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="130,22 162,78 98,78" fill="var(--surface)" stroke="var(--lead)" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="130,30 154,73 106,73" fill={accent} fillOpacity="0.35" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="130" y1="44" x2="130" y2="59" stroke="var(--ink)" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="130" cy="66" r="2.2" fill="var(--ink)" />
        <line x1="78" y1="56" x2="182" y2="56" stroke={accent} strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.85" />
      </svg>
    );
  }

  if (id === "ecosort") {
    return (
      <svg viewBox="0 0 260 110" className="w-full h-full" fill="none" aria-hidden="true">
        <g transform="translate(130 56)">
          <circle cx="0" cy="0" r="38" stroke="var(--lead)" strokeWidth="1.2" strokeOpacity="0.28" strokeDasharray="4 4" />
          <path d="M-24 -6 A25 25 0 0 1 12 -22" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="16,-19 9,-26 11,-15" fill="var(--ink)" />
          <path d="M23 -4 A25 25 0 0 1 -6 24" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
          <polygon points="-10,21 -3,28 -4,17" fill={accent} />
          <path d="M-19 16 A25 25 0 0 1 -24 -6" stroke="var(--lead)" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M0 -13 C12 -10 14 2 0 13 C-14 2 -12 -10 0 -13 Z"
            fill={accent}
            fillOpacity="0.45"
            stroke="var(--ink)"
            strokeWidth="1.6"
          />
          <line x1="0" y1="-6" x2="0" y2="11" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // helio: sleek solar panel grid + subtle sun motif + inspection highlight
  return (
    <svg viewBox="0 0 260 110" className="w-full h-full" fill="none" aria-hidden="true">
      <circle cx="204" cy="26" r="11" fill={accent} fillOpacity="0.7" stroke="var(--ink)" strokeWidth="1.5" />
      <g stroke={accent} strokeWidth="1.5" strokeLinecap="round">
        <line x1="204" y1="8" x2="204" y2="11" />
        <line x1="204" y1="41" x2="204" y2="44" />
        <line x1="186" y1="26" x2="189" y2="26" />
        <line x1="219" y1="26" x2="222" y2="26" />
      </g>
      <polygon points="58,34 176,34 196,86 38,86" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      <line x1="97" y1="34" x2="90" y2="86" stroke="var(--lead)" strokeWidth="1.3" strokeOpacity="0.6" />
      <line x1="137" y1="34" x2="144" y2="86" stroke="var(--lead)" strokeWidth="1.3" strokeOpacity="0.6" />
      <line x1="51" y1="51" x2="183" y2="51" stroke="var(--lead)" strokeWidth="1.3" strokeOpacity="0.6" />
      <line x1="45" y1="68" x2="189" y2="68" stroke="var(--lead)" strokeWidth="1.3" strokeOpacity="0.6" />
      <polygon points="97,51 139,51 141,68 93,68" fill={accent} fillOpacity="0.45" stroke={accent} strokeWidth="1.6" />
      <path d="M108 55 L118 62 L126 57" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="117" cy="60" r="16" stroke="var(--ink)" strokeWidth="1.3" strokeDasharray="3 3" />
    </svg>
  );
}

function GlowCard({ accent = "#B8A6DB", className = "", children }) {
  return (
    <div
      className={`glow-card ${className}`}
      style={{ "--card-accent": accent }}
    >
      <div className="glow-card-border glass-shadow h-full">
        <div className="glow-card-inner flex flex-col">{children}</div>
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)] text-[var(--ink)]"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center"
      >
        <h1 className="font-serif-loader text-3xl md:text-4xl font-semibold leading-tight tracking-wide text-[var(--lead)] whitespace-nowrap">
          Aditi Singh
        </h1>

        <div className="relative w-9 h-9 mt-7">
          {[0, 1, 2, 3, 4].map((dot) => (
            <motion.span
              key={dot}
              className="absolute inset-0 flex justify-center"
              animate={{ rotate: 360 }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: dot * 0.12,
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-[var(--lead)]"
                style={{ opacity: 1 - dot * 0.16 }}
              />
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function MemphisCluster({ variant = "skills" }) {
  const animStyles = (
    <style>{`
      @keyframes mc-float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-14px); }
      }
      @keyframes mc-float-alt {
        0%, 100% { transform: translateY(0px) translateX(0px); }
        50% { transform: translateY(12px) translateX(-8px); }
      }
      @keyframes mc-drift-x {
        0%, 100% { transform: translateX(0px); }
        50% { transform: translateX(16px); }
      }
      @keyframes mc-spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes mc-spin-rev {
        from { transform: rotate(360deg); }
        to { transform: rotate(0deg); }
      }
      @keyframes mc-pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.16); }
      }
      @keyframes mc-sway {
        0%, 100% { transform: rotate(-10deg) translateY(0px); }
        50% { transform: rotate(10deg) translateY(-8px); }
      }
      .mc-el {
        transform-box: fill-box;
        transform-origin: center;
      }
      .mc-float { animation: mc-float 3.2s ease-in-out infinite; }
      .mc-float-alt { animation: mc-float-alt 3.8s ease-in-out infinite; }
      .mc-drift-x { animation: mc-drift-x 3.4s ease-in-out infinite; }
      .mc-spin { animation: mc-spin 12s linear infinite; }
      .mc-spin-rev { animation: mc-spin-rev 10s linear infinite; }
      .mc-pulse { animation: mc-pulse 2.8s ease-in-out infinite; }
      .mc-sway { animation: mc-sway 3.5s ease-in-out infinite; }
    `}</style>
  );

  if (variant === "skills") {
    return (
      <svg viewBox="0 0 300 260" className="w-full h-full overflow-visible" fill="none" aria-hidden="true">
        {animStyles}
        <pattern id="dots-skills" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill="var(--lead)" fillOpacity="0.45" />
        </pattern>
        <rect x="20" y="18" width="96" height="60" fill="url(#dots-skills)" className="mc-el mc-drift-x" />
        <rect x="175" y="155" width="90" height="58" fill="url(#dots-skills)" className="mc-el mc-float-alt" />

        <g className="mc-el mc-spin">
          <circle cx="130" cy="100" r="42" stroke="var(--lead)" strokeWidth="1.2" strokeDasharray="6 4" />
          <circle cx="130" cy="100" r="32" stroke="var(--lavender)" strokeWidth="1.4" />
          <circle cx="130" cy="100" r="22" stroke="var(--lead)" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="130" cy="100" r="12" stroke="var(--rose)" strokeWidth="1.5" />
        </g>

        <g className="mc-el mc-float">
          <rect x="205" y="34" width="44" height="44" fill="var(--lavender)" fillOpacity="0.65" transform="rotate(45 227 56)" />
          <rect x="197" y="28" width="44" height="44" stroke="var(--lead)" strokeWidth="1.8" transform="rotate(45 219 50)" />
        </g>

        <path
          d="M24 180 L40 166 L56 180 L72 166 L88 180 L104 166 L120 180"
          stroke="var(--terracotta)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mc-el mc-drift-x"
        />

        <circle cx="72" cy="215" r="26" fill="var(--rose)" fillOpacity="0.6" className="mc-el mc-pulse" />
        <path
          d="M180 128 A26 26 0 0 1 232 128"
          stroke="var(--amber)"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="mc-el mc-sway"
        />

        <polygon points="150,220 168,244 132,244" fill="var(--amber)" fillOpacity="0.7" className="mc-el mc-float" />
        <g stroke="var(--lead)" strokeWidth="1.8" strokeLinecap="round" className="mc-el mc-spin">
          <path d="M250 100 L260 110 M260 100 L250 110" />
        </g>
        <g stroke="var(--lead)" strokeWidth="1.8" strokeLinecap="round" className="mc-el mc-spin-rev">
          <path d="M268 100 L278 110 M278 100 L268 110" />
        </g>
        <g stroke="var(--lead)" strokeWidth="1.8" strokeLinecap="round" className="mc-el mc-float-alt">
          <path d="M24 120 L34 130 M34 120 L24 130" />
        </g>
      </svg>
    );
  }

  if (variant === "hobbies") {
    return (
      <svg viewBox="0 0 300 240" className="w-full h-full overflow-visible" fill="none" aria-hidden="true">
        {animStyles}
        <pattern id="dots-hobbies" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill="var(--terracotta)" fillOpacity="0.6" />
        </pattern>
        <circle cx="80" cy="110" r="46" fill="url(#dots-hobbies)" className="mc-el mc-pulse" />

        <g className="mc-el mc-sway">
          <polygon points="210,36 254,108 166,108" fill="var(--amber)" fillOpacity="0.65" />
          <polygon points="198,28 242,100 154,100" stroke="var(--lead)" strokeWidth="1.8" />
        </g>

        <g className="mc-el mc-drift-x">
          <rect x="42" y="148" width="76" height="28" rx="14" fill="var(--lavender)" fillOpacity="0.65" />
          <rect x="52" y="158" width="76" height="28" rx="14" stroke="var(--lead)" strokeWidth="1.8" />
        </g>

        <path
          d="M158 175 Q 176 155, 194 175 T 230 175 T 266 175"
          stroke="var(--rose)"
          strokeWidth="3"
          strokeLinecap="round"
          className="mc-el mc-float-alt"
        />

        <circle cx="136" cy="52" r="16" fill="var(--terracotta)" fillOpacity="0.55" className="mc-el mc-float" />
        <path
          d="M238 198 L250 210 M250 198 L238 210"
          stroke="var(--lead)"
          strokeWidth="2"
          strokeLinecap="round"
          className="mc-el mc-spin"
        />
        <circle cx="258" cy="138" r="10" stroke="var(--lavender)" strokeWidth="2.5" className="mc-el mc-pulse" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 300 260" className="w-full h-full overflow-visible" fill="none" aria-hidden="true">
      {animStyles}
      <pattern id="dots-contact" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.5" fill="var(--lead)" fillOpacity="0.45" />
      </pattern>
      <rect x="165" y="22" width="102" height="62" fill="url(#dots-contact)" className="mc-el mc-drift-x" />

      <g className="mc-el mc-float">
        <rect x="42" y="42" width="74" height="74" fill="var(--rose)" fillOpacity="0.55" />
        <rect x="58" y="58" width="74" height="74" stroke="var(--lead)" strokeWidth="1.8" />
      </g>

      <g className="mc-el mc-spin">
        <circle cx="205" cy="155" r="46" fill="var(--amber)" fillOpacity="0.55" />
        <circle cx="192" cy="144" r="46" stroke="var(--lead)" strokeWidth="1.8" strokeDasharray="8 5" />
      </g>

      <path
        d="M32 188 L50 172 L68 188 L86 172 L104 188 L122 172"
        stroke="var(--lavender)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mc-el mc-drift-x"
      />

      <path
        d="M56 226 A28 28 0 0 1 112 226 Z"
        fill="var(--terracotta)"
        fillOpacity="0.65"
        className="mc-el mc-sway"
      />
      <g stroke="var(--lead)" strokeWidth="2" strokeLinecap="round" className="mc-el mc-spin">
        <path d="M138 220 L148 230 M148 220 L138 230" />
      </g>
      <g stroke="var(--lead)" strokeWidth="2" strokeLinecap="round" className="mc-el mc-spin-rev">
        <path d="M158 220 L168 230 M168 220 L158 230" />
      </g>
    </svg>
  );
}

export default function PortfolioPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [customHeroImage, setCustomHeroImage] = useState(null);
  const [customAboutImage, setCustomAboutImage] = useState(null);
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const fileInputRef = useRef(null);

  const fullTagline =
    "Somewhere between building applications, exploring databases, experimenting with AI, and opening one too many browser tabs.";
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    const loadTimer = setTimeout(() => setIsLoading(false), 1600);
    return () => clearTimeout(loadTimer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    if (isLoading) return;
    let i = 0;
    const timer = setInterval(() => {
      if (i <= fullTagline.length) {
        setTypedText(fullTagline.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 24);
    return () => clearInterval(timer);
  }, [isLoading]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomHeroImage(url);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("chdaditisingh@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const heroImage = customHeroImage || (darkMode ? "/hero-girl-dark.png" : "/hero-girl-light.png");
  const aboutImage = customAboutImage || (darkMode ? "/about-laptop-dark.png" : "/about-laptop-light.png");

  // Duplicate projects for seamless infinite marquee wrap-around
  const marqueeProjects = [...PROJECTS, ...PROJECTS];

  return (
    <>
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] font-mono relative transition-colors duration-300">
        {/* Subtle stained-glass ambient glow blobs */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
          <div
            className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-25 blur-3xl"
            style={{ background: "var(--lavender)" }}
          />
          <div
            className="absolute top-1/3 -right-24 w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--amber)" }}
          />
          <div
            className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--rose)" }}
          />
        </div>

        {/* Left Fixed Social Rail */}
        <div className="hidden lg:flex flex-col items-center gap-3 fixed left-5 top-0 z-30">
          <div className="w-[1.5px] h-36 bg-[var(--lead)] opacity-70" />
          <a
            href="https://github.com/aditii-07"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--lead)] hover:text-[var(--terracotta)] transition-colors p-1"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/aditi-singh-6903952a6/"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--lead)] hover:text-[var(--lavender)] transition-colors p-1"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <button
            onClick={handleCopyEmail}
            className="text-[var(--lead)] hover:text-[var(--rose)] transition-colors p-1"
            aria-label="Copy Email"
          >
            <Mail size={18} />
          </button>
        </div>

        {/* Fixed Navbar */}
        <header
          className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-[var(--lead)]/20 shadow-sm transition-colors duration-300"
          style={{ backgroundColor: "var(--nav-bg)" }}
        >
          <div className="w-full px-6 md:px-12 lg:px-16 py-3.5 flex items-center justify-between gap-4">
            <a
              href="#home"
              className="flex items-center gap-1 text-[var(--ink)] group shrink-0 md:ml-4"
            >
              <span className="text-[var(--muted)] text-sm md:text-base font-medium leading-none">&lt;</span>
              <span className="font-script text-2xl md:text-[30px] leading-none px-1.5 translate-y-[2px] text-[var(--ink)] group-hover:text-[var(--lavender)] transition-colors">
                Aditi Singh
              </span>
              <span className="text-[var(--muted)] text-sm md:text-base font-medium leading-none">/&gt;</span>
            </a>

            <div className="flex items-center gap-4 md:gap-6">
              <nav className="hidden md:flex items-center gap-5 text-xs md:text-sm">
                {NAV_ITEMS.map(({ id, label, color }) => {
                  const isActive = activeSection === id;
                  return (
                    <a
                      key={id}
                      href={`#${id}`}
                      className={`relative py-1 transition-colors ${
                        isActive
                          ? "text-[var(--ink)] font-semibold"
                          : "text-[var(--muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <span style={{ color }} className="font-bold">
                        #
                      </span>
                      {label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute left-0 right-0 -bottom-0.5 h-[2px]"
                          style={{ backgroundColor: color }}
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              {/* Cute Horizontal Light / Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label="Toggle dark mode"
                className="relative w-14 h-7 rounded-full border-2 border-[var(--lead)] bg-[var(--surface)] p-0.5 flex items-center transition-colors shrink-0"
              >
                <motion.span
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className={`w-5 h-5 rounded-full flex items-center justify-center shadow-sm ${
                    darkMode
                      ? "ml-auto bg-[var(--lavender)] text-[#1B1620]"
                      : "mr-auto bg-[var(--amber)] text-[#302730]"
                  }`}
                >
                  {darkMode ? <Moon size={11} /> : <Sun size={11} />}
                </motion.span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-[1260px] mx-auto px-6 relative z-10">
          {/* 1. HERO SECTION */}
          <section
            id="home"
            className="min-h-screen pt-20 pb-12 flex flex-col justify-center scroll-mt-20"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
              <motion.div
                className="md:col-span-7 space-y-6"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-3xl md:text-[38px] font-semibold leading-snug text-[var(--ink)]">
                  Turning <span className="text-[var(--terracotta)]">curiosity</span> into code,
                  and <span className="text-[var(--lavender)]">ideas</span> into impact.
                </h1>

                <p className="text-sm md:text-base min-h-[4.5rem] leading-relaxed text-[var(--muted)]">
                  {typedText}
                  <span className="inline-block w-2 h-4 bg-[var(--rose)] ml-1 animate-pulse align-middle" />
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#contacts"
                    className="inline-block border-2 border-[var(--lead)] bg-[#B8A6DB]/45 text-[var(--ink)] font-medium px-5 py-2.5 text-sm hover:bg-[#B8A6DB]/75 transition-colors glass-shadow"
                  >
                    Contact me!!
                  </a>
                  <a
                    href="https://github.com/aditii-07"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-[var(--lead)] bg-[var(--surface)] text-[var(--ink)] px-5 py-2.5 text-sm hover:bg-[#E3A33B]/30 transition-colors"
                  >
                    <Github size={16} /> GitHub
                  </a>
                </div>
              </motion.div>

              {/* Hero Visual with cute floating effects */}
              <motion.div
                className="md:col-span-5 flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                <div className="relative w-full max-w-[380px] aspect-[1280/1229]">
                  {/* Floating pastel frame & dot grid */}
                  <motion.div
                    className="absolute -left-5 top-8 w-20 h-20 border-2 border-[var(--lead)]/60 bg-[#DA8AA7]/25 -z-10"
                    animate={{ y: [0, -8, 0], rotate: [0, -4, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    className="absolute -right-4 bottom-8 w-20 h-20 dot-grid opacity-80 -z-10"
                    animate={{ y: [0, 8, 0], x: [0, 3, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  />

                  {/* Cute floating sparkles & mini code chip */}
                  <motion.div
                    className="absolute -top-5 -left-4 z-20 p-2 rounded-full border-2 border-[var(--lead)] bg-[var(--surface)] text-[var(--amber)] hover:bg-[var(--amber)] hover:text-[#1B1620] transition-colors cursor-pointer glass-shadow"
                    animate={{ y: [0, -9, 0], rotate: [0, 14, 0] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Sparkles size={16} />
                  </motion.div>

                  <motion.div
                    className="absolute -top-4 right-6 z-20 px-2.5 py-1 border-2 border-[var(--lead)] bg-[var(--lavender)] text-[#1B1620] hover:bg-[var(--amber)] hover:text-[#1B1620] transition-colors cursor-pointer text-[11px] font-bold flex items-center justify-center glass-shadow"
                    animate={{ y: [0, -10, 0], rotate: [3, -3, 3] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    &lt;/&gt;
                  </motion.div>

                  <motion.div
                    className="absolute top-1/2 -right-5 z-20 p-1.5 rounded-full border-2 border-[var(--lead)] bg-[var(--surface)] text-[var(--rose)] hover:bg-[var(--rose)] hover:text-[#1B1620] transition-colors cursor-pointer glass-shadow"
                    animate={{ y: [0, -10, 0], scale: [1, 1.12, 1] }}
                    transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                  >
                    <Star size={14} className="fill-current" />
                  </motion.div>

                  <motion.div
                    className="w-full h-full border-2 border-[var(--lead)] bg-[var(--surface)] flex items-center justify-center overflow-hidden relative glass-shadow"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <img
                      src={heroImage}
                      alt="Girl coding on laptop with plants"
                      className="w-full h-full object-cover"
                    />

                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-2.5 right-2.5 bg-[#FCF9F4]/95 border border-[#493B46] text-[#302730] text-[11px] px-2.5 py-1 flex items-center gap-1.5 hover:bg-[#E3A33B]/40 transition-all opacity-0 hover:opacity-100 focus:opacity-100"
                    >
                      <Upload size={11} />
                      Swap
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </motion.div>
                </div>

                <div className="w-full max-w-[380px] border-2 border-t-0 border-[var(--lead)] px-3 py-2 flex items-center gap-2.5 text-sm bg-[var(--surface)]">
                  <span className="w-3.5 h-3.5 bg-[var(--amber)] border border-[var(--lead)] inline-block shrink-0" />
                  <span className="text-[var(--lead)]">
                    Currently working on{" "}
                    <strong className="text-[var(--ink)] font-semibold">Portfolio</strong>
                  </span>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 2. ABOUT ME SECTION */}
          <section
            id="about-me"
            className="min-h-[88vh] py-20 md:py-28 flex flex-col justify-center scroll-mt-20"
          >
            <div className="flex items-center gap-4 mb-14 md:mb-16">
              <h2 className="text-2xl md:text-[32px] font-medium text-[var(--ink)]">
                <span className="text-[var(--rose)]">#</span>about-me
              </h2>
              <div className="h-[2px] bg-[var(--rose)] w-56" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
              <div className="md:col-span-7 space-y-5 text-sm md:text-[15px] leading-8 text-[var(--lead)]">
                <p>
                  I&apos;m Aditi Singh, a Computer Science Engineering student interested in the
                  intersection of software development, database systems, and artificial intelligence.
                </p>
                <p>
                  I enjoy building applications that combine well-structured backend systems,
                  efficient data management, and intelligent functionality. From developing full-stack
                  applications and designing REST APIs to working with recommendation systems and
                  predictive models, I like exploring how different areas of computing come together
                  to solve real-world problems.
                </p>
                <p>
                  My interests lie in building scalable, data-driven applications, understanding the
                  systems behind them, and transforming complex ideas into practical solutions.
                  I&apos;m continuously strengthening my software engineering foundations while
                  exploring emerging technologies and their real-world applications.
                </p>
              </div>

              {/* About Visual with cute floating effects */}
              <div className="md:col-span-5 flex items-center justify-center relative">
                <div className="relative w-full max-w-[340px] aspect-[1265/1280]">
                  <motion.div
                    className="dot-grid w-16 h-16 absolute -top-5 -left-5 opacity-80 -z-10"
                    animate={{ y: [0, -7, 0] }}
                    transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    className="w-12 h-12 rounded-full bg-[#B8A6DB]/45 border border-[var(--lead)] absolute -bottom-4 -right-4 -z-10"
                    animate={{ scale: [1, 1.12, 1], y: [0, 5, 0] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                  />

                  {/* Cute floating coffee & heart badges */}
                  <motion.div
                    className="absolute -top-4 -right-3 z-20 p-2 rounded-full border-2 border-[var(--lead)] bg-[var(--surface)] text-[var(--terracotta)] hover:bg-[var(--terracotta)] hover:text-[#1B1620] transition-colors cursor-pointer glass-shadow"
                    animate={{ y: [0, -8, 0], rotate: [-8, 8, -8] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Coffee size={15} />
                  </motion.div>

                  <motion.div
                    className="absolute bottom-6 -left-5 z-20 p-1.5 rounded-full border-2 border-[var(--lead)] bg-[var(--surface)] text-[var(--rose)] hover:bg-[var(--rose)] hover:text-[#1B1620] transition-colors cursor-pointer glass-shadow"
                    animate={{ y: [0, 8, 0], scale: [1, 1.15, 1] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  >
                    <Heart size={14} className="fill-current" />
                  </motion.div>

                  <motion.div
                    className="w-full h-full border-2 border-[var(--lead)] bg-[var(--surface)] overflow-hidden glass-shadow"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <img
                      src={aboutImage}
                      alt="Laptop with coffee and croissant"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. PROJECTS SECTION — Infinite fluid marquee + All grid toggle */}
          <section
            id="projects"
            className="min-h-[88vh] py-20 md:py-28 flex flex-col justify-center scroll-mt-20"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-12">
              <div className="flex items-center gap-4 flex-1 min-w-[220px]">
                <h2 className="text-2xl md:text-[32px] font-medium text-[var(--ink)]">
                  <span className="text-[var(--terracotta)]">#</span>projects
                </h2>
                <div className="h-[2px] bg-[var(--terracotta)] flex-1 max-w-[300px]" />
              </div>

              <button
                onClick={() => setShowAllGrid((prev) => !prev)}
                className="inline-flex items-center gap-2 text-sm border-2 border-[var(--lead)] bg-[var(--surface)] px-4 py-1.5 text-[var(--ink)] hover:bg-[#DA8AA7]/40 transition-colors"
              >
                {showAllGrid ? (
                  <>
                    <SlidersHorizontal size={14} /> Marquee
                  </>
                ) : (
                  <>
                    <LayoutGrid size={14} /> All
                  </>
                )}
              </button>
            </div>

            {!showAllGrid ? (
              <div className="marquee-wrapper">
                <div className="marquee-track">
                  {marqueeProjects.map((proj, idx) => (
                    <GlowCard
                      key={`${proj.title}-${idx}`}
                      accent={proj.accent}
                      className="w-[310px] sm:w-[340px] shrink-0"
                    >
                      <div
                        className="h-40 border-b-2 border-[var(--lead)] p-3 flex flex-col justify-between relative overflow-hidden"
                        style={{ backgroundColor: `${proj.accent}35` }}
                      >
                        <span className="text-[10px] uppercase tracking-wider text-[var(--ink)] border border-[var(--lead)] bg-[var(--surface)]/90 px-2 py-0.5 self-start z-10">
                          {proj.tag}
                        </span>
                        <div className="absolute inset-0 pt-6 px-3 pb-2 flex items-center justify-center">
                          <ProjectArtwork id={proj.id} accent={proj.accent} />
                        </div>
                      </div>

                      <div className="px-3 py-2 border-b-2 border-[var(--lead)] text-xs text-[var(--muted)]">
                        {proj.stack}
                      </div>

                      <div className="p-4 flex flex-col flex-1 justify-between gap-5">
                        <div>
                          <h3 className="text-lg font-semibold text-[var(--ink)] mb-2">
                            {proj.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-[var(--lead)]">
                            {proj.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={proj.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 border-2 border-[var(--lead)] bg-[var(--bg)] text-[var(--ink)] text-xs sm:text-sm px-3.5 py-1.5 hover:bg-[#B8A6DB]/45 transition-colors"
                          >
                            GitHub <ExternalLink size={13} />
                          </a>
                          {proj.demo && (
                            <a
                              href={proj.demo}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 border-2 border-[var(--lead)] text-[var(--ink)] text-xs sm:text-sm px-3.5 py-1.5 hover:opacity-85 transition-opacity"
                              style={{ backgroundColor: `${proj.accent}55` }}
                            >
                              Live Demo <ExternalLink size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </GlowCard>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {PROJECTS.map((proj, idx) => (
                  <motion.div
                    key={proj.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                  >
                    <GlowCard accent={proj.accent}>
                      <div className="grid grid-cols-1 md:grid-cols-12">
                        <div
                          className="md:col-span-4 min-h-[160px] border-b-2 md:border-b-0 md:border-r-2 border-[var(--lead)] p-3 flex flex-col justify-between relative overflow-hidden"
                          style={{ backgroundColor: `${proj.accent}35` }}
                        >
                          <span className="text-[10px] uppercase tracking-wider text-[var(--ink)] border border-[var(--lead)] bg-[var(--surface)]/90 px-2 py-0.5 self-start z-10">
                            {proj.tag}
                          </span>
                          <div className="w-full h-28 flex items-center justify-center">
                            <ProjectArtwork id={proj.id} accent={proj.accent} />
                          </div>
                        </div>

                        <div className="md:col-span-8 p-5 flex flex-col justify-between gap-4">
                          <div>
                            <div className="text-xs text-[var(--muted)] mb-2">{proj.stack}</div>
                            <h3 className="text-xl font-semibold text-[var(--ink)] mb-2">
                              {proj.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-[var(--lead)]">
                              {proj.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            <a
                              href={proj.github}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 border-2 border-[var(--lead)] bg-[var(--bg)] text-[var(--ink)] text-sm px-4 py-1.5 hover:bg-[#B8A6DB]/45 transition-colors"
                            >
                              GitHub <ExternalLink size={14} />
                            </a>
                            {proj.demo && (
                              <a
                                href={proj.demo}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 border-2 border-[var(--lead)] text-[var(--ink)] text-sm px-4 py-1.5 hover:opacity-85 transition-opacity"
                                style={{ backgroundColor: `${proj.accent}55` }}
                              >
                                Live Demo <ExternalLink size={14} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </GlowCard>
                  </motion.div>
                ))}
              </div>
            )}
          </section>

          {/* 4. SKILLS SECTION */}
          <section
            id="skills"
            className="min-h-[88vh] py-20 md:py-28 flex flex-col justify-center scroll-mt-20"
          >
            <div className="flex items-center gap-4 mb-14 md:mb-16">
              <h2 className="text-2xl md:text-[32px] font-medium text-[var(--ink)]">
                <span className="text-[var(--amber)]">#</span>skills
              </h2>
              <div className="h-[2px] bg-[var(--amber)] w-56" />
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">
              <div className="hidden lg:block w-[300px] h-[260px] shrink-0">
                <MemphisCluster variant="skills" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full flex-1">
                {SKILL_COLUMNS.map((col, colIdx) => (
                  <div key={colIdx} className="flex flex-col gap-4">
                    {col.map((box, boxIdx) => (
                      <motion.div
                        key={box.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.4, delay: (colIdx + boxIdx) * 0.08 }}
                      >
                        <GlowCard accent={box.accent}>
                          <div
                            className="px-4 py-2.5 text-[15px] font-semibold text-[var(--ink)] border-b-2 border-[var(--lead)]"
                            style={{ backgroundColor: `${box.accent}42` }}
                          >
                            {box.title}
                          </div>
                          <ul className="px-4 py-4 text-sm leading-relaxed text-[var(--lead)] space-y-1.5">
                            {box.items.map((item) => (
                              <li key={item}>• {item}</li>
                            ))}
                          </ul>
                        </GlowCard>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. BEYOND THE CODE SECTION */}
          <section
            id="beyond-the-code"
            className="min-h-[88vh] py-20 md:py-28 flex flex-col justify-center scroll-mt-20"
          >
            <div className="flex items-center gap-4 mb-14 md:mb-16">
              <h2 className="text-2xl md:text-[32px] font-medium text-[var(--ink)]">
                <span className="text-[var(--lavender)]">#</span>beyond-the-code
              </h2>
              <div className="h-[2px] bg-[var(--lavender)] w-48" />
            </div>

            <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start justify-between gap-10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full flex-1">
                {HOBBY_COLUMNS.map((col, colIdx) => (
                  <div
                    key={colIdx}
                    className={`flex flex-col gap-4 ${colIdx === 1 ? "sm:mt-6" : ""}`}
                  >
                    {col.map((item, idx) => (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, delay: (colIdx + idx) * 0.06 }}
                      >
                        <GlowCard accent={item.accent}>
                          <div
                            className="px-4 py-2.5 text-sm font-semibold text-[var(--ink)] border-b-2 border-[var(--lead)]"
                            style={{ backgroundColor: `${item.accent}42` }}
                          >
                            {item.title}
                          </div>
                          <p className="px-4 py-4 text-xs md:text-sm leading-relaxed text-[var(--lead)]">
                            {item.text}
                          </p>
                        </GlowCard>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="hidden lg:block w-[360px] h-[300px] shrink-0 self-center">
                <MemphisCluster variant="hobbies" />
              </div>
            </div>
          </section>

          {/* 6. CONTACTS SECTION */}
          <section
            id="contacts"
            className="min-h-[88vh] py-20 md:py-28 flex flex-col justify-center scroll-mt-20"
          >
            <div className="flex items-center gap-4 mb-14 md:mb-16">
              <h2 className="text-2xl md:text-[32px] font-medium text-[var(--ink)]">
                <span className="text-[var(--terracotta)]">#</span>contacts
              </h2>
              <div className="h-[2px] bg-[var(--terracotta)] w-56" />
            </div>

            <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-12">
              <div className="w-full max-w-[320px] h-[270px] shrink-0">
                <MemphisCluster variant="contact" />
              </div>

              <div className="max-w-lg space-y-5 md:text-left">
                <h2 className="text-2xl md:text-[30px] font-bold leading-snug text-[var(--ink)]">
                  Let&apos;s Make Something Happen.
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-[var(--lead)]">
                  Open to opportunities, collaborations, or simply connecting with like-minded
                  people. I&apos;d love to hear from you!
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="mailto:chdaditisingh@gmail.com"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 border-2 border-[var(--lead)] bg-[#C87A65]/40 text-[var(--ink)] text-sm font-medium px-4 py-2.5 hover:bg-[#C87A65]/70 transition-colors glass-shadow"
                  >
                    <Mail size={16} /> Email Me
                  </a>

                  <a
                    href="https://www.linkedin.com/in/aditi-singh-6903952a6/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-[var(--lead)] bg-[#B8A6DB]/45 text-[var(--ink)] text-sm font-medium px-4 py-2.5 hover:bg-[#B8A6DB]/75 transition-colors glass-shadow"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>

                  <a
                    href="https://github.com/aditii-07"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-[var(--lead)] bg-[#E3A33B]/40 text-[var(--ink)] text-sm font-medium px-4 py-2.5 hover:bg-[#E3A33B]/70 transition-colors glass-shadow"
                  >
                    <Github size={16} /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer
          className={`border-t border-[var(--lead)]/20 py-10 relative z-10 backdrop-blur-md transition-colors duration-300 ${
            darkMode ? "bg-black/45" : "bg-white/55"
          }`}
        >
          <div className="max-w-[1260px] mx-auto px-6 text-center space-y-1.5">
            <h3 className="text-sm md:text-base font-semibold text-[var(--ink)] tracking-wide">
              That&apos;s a wrap.
            </h3>
            <p className="text-xs md:text-sm text-[var(--muted)]">
              Until the next project, experiment, or questionable debugging decisions.
            </p>
          </div>
        </footer>

        {/* Toast Notification */}
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-6 right-6 bg-[var(--surface)] border-2 border-[var(--lead)] text-[var(--ink)] px-4 py-2.5 text-sm glass-shadow z-50 flex items-center gap-2"
            >
              <Check size={15} className="text-[var(--lavender)]" />
              Email copied to clipboard!
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
