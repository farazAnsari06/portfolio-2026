"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { nav } from "@/lib/site";

export default function Nav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const ids = [...nav.map((n) => n.id), "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="wrap">
        <a className="logo" href="#top" aria-label="Faraz Ansari, back to top">
          faraz<b />
        </a>
        <nav aria-label="Sections">
          <ul className="pills">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={active === n.id}>
                  {active === n.id && (
                    <motion.span className="bubble" layoutId="nav-bubble" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  )}
                  <span>{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="navcta" href="#contact">
          Hire me <i aria-hidden="true">→</i>
        </a>
      </div>
    </header>
  );
}
