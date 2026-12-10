"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram, FaTiktok, FaGithub, FaArrowRight } from "react-icons/fa6";
import Typed from "typed.js";
import Navbar from "@/components/Navbar";
import ButterflyCanvas from "@/components/ButterflyCanvas";

/* -------------------------------------------------- */
/*  Typed.js component — inits after its own mount    */
/* -------------------------------------------------- */
const HeroTyped = () => {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!el.current) return;
    const typed = new Typed(el.current, {
      strings: ["Fullstack Developer", "System Analyst", "UI/UX Designer"],
      typeSpeed: 70,
      backSpeed: 40,
      backDelay: 2000,
      startDelay: 500,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });
    return () => typed.destroy();
  }, []);

  return <span ref={el} />;
};

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        /* ── Loading Screen ─────────────────────────── */
        <motion.div
          key="loader"
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7 } }}
        >
          <div className="loading-logo">
            alip<span>.</span>
          </div>
          <div className="loading-bar-wrap">
            <div className="loading-bar-fill" />
          </div>
        </motion.div>
      ) : (
        /* ── Main Content ────────────────────────────── */
        <motion.div
          key="page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Navbar onScrollTo={scrollTo} />

          {/* ══════════════════════════════════════════
              HERO
          ══════════════════════════════════════════ */}
          <section id="hero" className="hero">
            <ButterflyCanvas />

            {/* Text block */}
            <div className="hero-text">
              <motion.h1
                className="hero-heading"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.8 }}
              >
                <HeroTyped />
              </motion.h1>

              <motion.p
                className="hero-sub"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Building digital experiences that are fast, beautiful, and made
                to last.
              </motion.p>

              <motion.button
                className="hero-btn"
                onClick={() => scrollTo("services")}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0 }}
                whileHover={{ scale: 1.03 }}
              >
                <span className="hero-btn-icon">↓</span>
                My Services
              </motion.button>
            </div>
          </section>

          {/* Brand strip */}
          <motion.div
            className="brand-strip"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            {[
              "Next.js",
              "React",
              "TypeScript",
              "PHP & Laravel",
              "Node.js",
              "Figma",
            ].map((b) => (
              <span className="brand-item" key={b}>
                {b}
              </span>
            ))}
          </motion.div>

          {/* ══════════════════════════════════════════
              SERVICES
          ══════════════════════════════════════════ */}
          <section id="services" className="section-lp">
            <div className="section-tag">What I Do</div>

            <div className="services-row">
              {[
                {
                  num: "01",
                  title: "Web Design",
                  desc: "Crafting beautiful, user-centric interfaces that merge aesthetics with function. Every pixel is intentional and every interaction is purposeful.",
                  label: "About Web Design",
                },
                {
                  num: "02",
                  title: "Development",
                  desc: "Clean, scalable code using modern frameworks. From landing pages to complex full-stack applications, built for performance and maintainability.",
                  label: "About Development",
                },
                {
                  num: "03",
                  title: "UI/UX & Figma",
                  desc: "Designing and prototyping intuitive digital experiences in Figma before a single line of code is written. User flows, wireframes, high-fi mockups.",
                  label: "About UI/UX",
                },
              ].map((s, i) => (
                <motion.div
                  key={s.num}
                  className="svc-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                >
                  <div className="svc-num">{s.num}</div>
                  <div className="svc-title">{s.title}</div>
                  <p className="svc-desc">{s.desc}</p>
                  <button className="svc-link" onClick={() => scrollTo("work")}>
                    {s.label} <FaArrowRight size={9} />
                  </button>
                </motion.div>
              ))}
            </div>
          </section>

          <div className="gold-line" />

          {/* ══════════════════════════════════════════
              SELECTED WORK
          ══════════════════════════════════════════ */}
          <section
            id="work"
            className="section-lp"
            style={{ paddingTop: "4rem" }}
          >
            <div className="work-header">
              <div>
                <div className="section-tag">Portfolio</div>
                <h2 className="work-h2">
                  Selected <em>Work</em>
                </h2>
              </div>
              <button className="see-all">
                See All <FaArrowRight size={9} />
              </button>
            </div>

            <div className="work-grid">
              {[
                {
                  href: "https://website-l-a.vercel.app/",
                  src: "https://s0.wordpress.com/mshots/v1/https%3A%2F%2Fwebsite-l-a.vercel.app%2F?w=800&h=500",
                  name: "Website L.A",
                  cat: "Web Design",
                },
                {
                  href: "https://lah-formulir.vercel.app/",
                  src: "https://s0.wordpress.com/mshots/v1/https%3A%2F%2Flah-formulir.vercel.app%2F?w=800&h=500",
                  name: "LAH Formulir",
                  cat: "UI/UX · Development",
                },
                {
                  href: "https://tumbenradio.vercel.app/",
                  src: "https://s0.wordpress.com/mshots/v1/https%3A%2F%2Ftumbenradio.vercel.app%2F?w=800&h=500",
                  name: "L.A Live Radio",
                  cat: "Development",
                },
              ].map((p, i) => {
                const Tag = p.href ? "a" : "div";
                const extraProps = p.href
                  ? {
                      href: p.href,
                      target: "_blank",
                      rel: "noopener noreferrer",
                    }
                  : {};
                return (
                  <motion.div
                    key={p.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.55 }}
                  >
                    <Tag className="work-card" {...(extraProps as any)}>
                      <img src={p.src} alt={p.name} />
                      <div className="work-card-overlay">
                        <div className="work-card-meta">
                          <span className="work-card-name">{p.name}</span>
                          <span className="work-card-cat">{p.cat}</span>
                        </div>
                      </div>
                    </Tag>
                  </motion.div>
                );
              })}
            </div>
          </section>

          <div className="gold-line" />

          {/* ══════════════════════════════════════════
              ABOUT
          ══════════════════════════════════════════ */}
          <section id="about" className="section-lp about-grid">
            {/* Image */}
            <motion.div
              className="about-img-wrap"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75 }}
            >
              <img src="/profile.jpg" alt="Alip" />
              <div className="about-frame" />
            </motion.div>

            {/* Text */}
            <motion.div
              className="about-body"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.15 }}
            >
              <div className="section-tag">About Me</div>
              <h2>
                Turning ideas into <em>digital reality</em>
              </h2>
              <p>
                Hey there! I&apos;m a Software Engineering student at{" "}
                <span style={{ color: "var(--color-gold)" }}>
                  Politeknik Astra
                </span>{" "}
                who&apos;s basically obsessed with how things work and how they
                look. Whether I&apos;m wearing my System Analyst, UI/UX
                Designer, or Fullstack Developer hat, I love taking an idea from
                messy brainstorms and system flows all the way to a clean
                interface and working code. At the end of the day, I just enjoy
                turning complex problems into digital stuff that actually feels
                good to use.
              </p>
              <p>
                When I&apos;m not glued to my screen, you&apos;ll probably find
                me out taking photos, sketching, or hunting down the best coffee
                in town.
              </p>

              <div className="skills-grid">
                {[
                  "Next.js / React",
                  "Node.js",
                  "PHP & Laravel",
                  "SQL Server",
                  "TypeScript",
                  "CSS & Animations",
                  "PostgreSQL",
                  "Golang",
                  "Figma",
                ].map((sk) => (
                  <div key={sk} className="skill-item">
                    {sk}
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          <div className="gold-line" />

          {/* ══════════════════════════════════════════
              CONTACT
          ══════════════════════════════════════════ */}
          <section id="contact" className="contact-wrap">
            <motion.div
              className="contact-left"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="section-tag">Get In Touch</div>
              <h2>
                Let&apos;s <em>Chat!</em>
              </h2>
              <p>
                Open to collaborations, freelance work, or just sharing memes.
                Hit me up on any of my socials below.
              </p>
            </motion.div>

            <motion.div
              className="social-links"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              {[
                {
                  href: "https://www.instagram.com/alipppp_turu/",
                  icon: <FaInstagram />,
                  label: "@alipppp_turu",
                },
                {
                  href: "https://www.tiktok.com/@ayy_tukang_turu",
                  icon: <FaTiktok />,
                  label: "@ayy_tukang_turu",
                },
                {
                  href: "https://github.com/KueDonat",
                  icon: <FaGithub />,
                  label: "@KueDonat",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  {s.icon}
                  {s.label}
                </a>
              ))}
            </motion.div>
          </section>

          {/* Footer */}
          <footer className="dark-footer">
            <span className="footer-text">
              © 2025 Alip — All rights reserved.
            </span>
            <span className="footer-text">Built with Next.js &amp; ❤️</span>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
