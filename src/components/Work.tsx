"use client";

import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "AgriNexus",
    category: "Autonomous Multi-Agent Agronomy & Supply Chain Platform",
    description: "An autonomous 5-agent agronomy platform combining 80ms offline Edge AI vision, live GPS weather intelligence, and 38 verified ICAR protocols. Enforces deterministic C++17 statutory safety boundaries, mints immutable crop passports on Base Sepolia L2, and delivers spoken voice advisories across 11 Indian languages via Sarvam AI.",
    tools: "React 18, FastAPI, LangGraph, C++17, ONNX, Solidity, Sarvam AI, MongoDB",
    image: "assets/images/agrinexus.jpg",
    githubLink: "https://github.com/Player1205/AgriNexus",
    deployedLink: "https://agri-nexus-eosin.vercel.app",
  },
  {
    title: "GuardCall",
    category: "Real-Time AI Scam Interceptor & Co-Pilot",
    description: "A real-time AI co-pilot that streams live phone audio over WebSockets to Deepgram for ultra-low-latency transcription and evaluates manipulation tactics with Groq (Llama 3.3). Delivers silent live coaching cards, cross-checks community scam databases, and auto-generates PII-scrubbed police FIR incident reports.",
    tools: "React, Vite, Tailwind CSS, Zustand, Framer Motion, Node.js, Express, Socket.IO, MongoDB, Deepgram, Groq",
    image: "assets/guardcall.jpg",
    githubLink: "https://github.com/Player1205/GuardCall",
    deployedLink: "https://guardcall-three.vercel.app",
  },
  {
    title: "IPL Roster Optimizer",
    category: "ML-Powered Squad Valuation & MILP Optimization Engine",
    description: "A full-stack AI sports analytics platform that predicts future player performance across 182+ athletes using Scikit-Learn regression models and computes a proprietary Value Index. Applies PuLP Mixed-Integer Linear Programming (MILP) to build optimal 25-player squads under a strict ₹100 crore salary cap with an interactive trade simulator.",
    tools: "React, Tailwind CSS, Recharts, Python, FastAPI, Scikit-Learn, PuLP",
    image: "assets/images/ml_ipl_optimizer.jpg",
    githubLink: "https://github.com/Player1205/ML-RosterOptimiser",
    deployedLink: "",
  },
  {
    title: "DataPassport-IQ",
    category: "Zero-Trust AI Dataset Provenance & Web3 Notarization",
    description: "A Web3 cryptographic notarization platform that hashes AI training datasets client-side via SHA-256 and anchors immutable dataset passports to the Base Sepolia L2 blockchain. Integrates ArmorIQ and ArmorClaw fail-closed guardrails to block prompt injections and data poisoning before on-chain verification.",
    tools: "React, Vite, Tailwind CSS, Node.js, Express, Solidity, Ethers.js, Base Sepolia, ArmorIQ",
    image: "assets/images/data_passport.jpg",
    githubLink: "https://github.com/Player1205/DataPassport-IQ",
    deployedLink: "https://datapassport-frontend.netlify.app/",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">{project.category}</p>
                        <p className="carousel-description">{project.description}</p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools:</span> {project.tools}
                        </div>
                        <div className="carousel-buttons">
                          {project.githubLink && (
                            <a
                              href={project.githubLink}
                              target="_blank"
                              rel="noreferrer"
                              className="carousel-link github-btn"
                              data-cursor="disable"
                            >
                              View on GitHub &rarr;
                            </a>
                          )}
                          {project.deployedLink && (
                            <a
                              href={project.deployedLink}
                              target="_blank"
                              rel="noreferrer"
                              className="carousel-link deploy-btn"
                              data-cursor="disable"
                            >
                              Live Demo &rarr;
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-box">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.githubLink}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "active" : ""}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
