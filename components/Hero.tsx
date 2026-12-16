"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import portrait from "@/assets/faraz-portrait.webp";
import { profile } from "@/lib/site";

const panels = [
  { i: "XJ", k: "XJOINS", s: "ETL platform UI" },
  { i: "AV", k: "Aryventory", s: "GST billing app" },
  { i: "SM", k: "School app", s: "Live bus tracking" },
  { i: "AG", k: "Custom grid", s: "Pivot + filters" },
  { i: "RF", k: "Flow canvas", s: "Pipeline editor" },
  { i: "WS", k: "Real-time", s: "WebSocket updates" },
];

const ease = [0.2, 0.7, 0.2, 1] as const;

function Orbit() {
  const rot = useMotionValue(0);
  const reduce = useReducedMotion();
  useAnimationFrame((_, dt) => {
    if (!reduce) rot.set(rot.get() + dt * 0.012);
  });
  const transform = useTransform(rot, (r) => `rotateX(-12deg) rotateY(${r}deg)`);
  return (
    <motion.div className="orbit" style={{ transform, top: "64%" }} aria-hidden="true">
      {panels.map((p, idx) => (
        <div
          key={p.k}
          className="panel3d"
          style={{ transform: `translate(-50%, -50%) rotateY(${(idx * 360) / panels.length}deg) translateZ(clamp(130px, 17vw, 210px))` }}
        >
          <small><i>{p.i}</i>{p.s}</small>
          <strong>{p.k}</strong>
        </div>
      ))}
    </motion.div>
  );
}

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 80, damping: 20 });
  const { scrollY } = useScroll();
  const ghostX = useTransform(scrollY, [0, 800], [0, -160]);
  const stageY = useTransform(scrollY, [0, 800], [0, 80]);

  const onMove = (e: React.PointerEvent) => {
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  const line1 = ["Clean", "code."];
  const line2 = ["Real", "products."];

  return (
    <section className="hero" id="top" onPointerMove={onMove} aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.p className="label" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            {profile.role} · {profile.city}
          </motion.p>
          <h1 id="hero-title">
            <span className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
              Faraz Ansari, full-stack software engineer.{" "}
            </span>
            <span aria-hidden="true" style={{ display: "block" }}>
              {line1.map((w, i) => (
                <span key={w} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.06em" }}>
                  <motion.span style={{ display: "inline-block" }} initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1 + i * 0.08, ease }}>
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
            </span>
            <em aria-hidden="true">
              {line2.map((w, i) => (
                <span key={w} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.1em" }}>
                  <motion.span style={{ display: "inline-block" }} initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.3 + i * 0.08, ease }}>
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
            </em>
          </h1>
          <motion.p className="sub" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease }}>
            I&apos;m Faraz Ansari, a full-stack engineer who ships web and mobile products with React, Next.js, React Native and Node.js, from enterprise data platforms to apps people use every day.
          </motion.p>
          <motion.div className="ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.62, ease }}>
            <a className="btn" href="#work">
              Explore my work <span className="dot" aria-hidden="true">→</span>
            </a>
            <a className="btn ghost" href="#contact">Let&apos;s talk</a>
          </motion.div>
        </div>

        <motion.div
          ref={stage}
          className="stage"
          style={{ rotateX: rx, rotateY: ry, y: stageY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.15, ease }}
        >
          <div className="portrait">
            <Image src={portrait} alt="Portrait of Faraz Ansari, full-stack software engineer from Mumbai" priority sizes="(max-width: 960px) 90vw, 560px" placeholder="blur" />
          </div>
          <Orbit />

          <svg className="tether" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M14 34 C 18 60, 34 66, 46 64" fill="none" stroke="rgba(244,239,231,.45)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path d="M86 80 C 84 70, 72 66, 60 64" fill="none" stroke="rgba(244,239,231,.45)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>

          <motion.div className="glass a" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.7, ease }}>
            <div className="ico" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12h3l2-6 4 12 2-6h5" /></svg>
            </div>
            <div className="k">~2 yrs</div>
            <p>Shipping scalable web and mobile products.</p>
          </motion.div>
          <motion.div className="glass b" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.85, ease }}>
            <div className="ico" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 4v16" /></svg>
            </div>
            <div className="k">~$1k/yr</div>
            <p>Saved by replacing a paid data-grid licence.</p>
          </motion.div>

          <svg className="badge" viewBox="0 0 100 100" aria-hidden="true">
            <defs><path id="circ" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
            <text><textPath href="#circ" textLength="236" lengthAdjust="spacing">Open to work · Full stack · Mumbai ·</textPath></text>
            <path d="M50 38 L53 47 L62 50 L53 53 L50 62 L47 53 L38 50 L47 47 Z" fill="#f4efe7" />
          </svg>
        </motion.div>
      </div>

      <motion.div className="ghost-word" style={{ x: ghostX }} aria-hidden="true">faraz ansari</motion.div>
      <a className="scroll-hint" href="#work">Scroll to discover <span aria-hidden="true">↓</span></a>
    </section>
  );
}
