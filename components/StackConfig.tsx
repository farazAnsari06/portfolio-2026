"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillGroups } from "@/lib/site";

export default function StackConfig() {
  const [tab, setTab] = useState(0);
  const g = skillGroups[tab];
  const total = skillGroups.reduce((n, s) => n + s.items.length, 0);

  return (
    <div className="config">
      <div className="top">
        <span>Faraz / Stack</span>
        <span>{String(tab + 1).padStart(2, "0")} / {String(skillGroups.length).padStart(2, "0")}</span>
      </div>
      <h3 id="stack-tabs-label">Choose a layer</h3>
      <div className="seg" role="tablist" aria-labelledby="stack-tabs-label">
        {skillGroups.map((s, i) => (
          <button
            key={s.name}
            id={`tab-${i}`}
            role="tab"
            type="button"
            aria-selected={tab === i}
            aria-controls="stack-panel"
            onClick={() => setTab(i)}
          >
            {tab === i && <motion.span className="bubble" layoutId="seg-bubble" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span>{s.name}</span>
          </button>
        ))}
      </div>
      <div className="items" id="stack-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        <AnimatePresence mode="popLayout">
          {g.items.map((it, i) => (
            <motion.span
              key={g.name + it}
              initial={{ opacity: 0, y: 14, rotateX: -60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: i * 0.04, duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            >
              {it}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
      <div className="foot">
        <span>{g.name} · {g.items.length} tools</span>
        <span>{total} tools across the stack</span>
      </div>
      {/* Full list stays in the HTML for search engines */}
      <ul hidden>
        {skillGroups.map((s) => (
          <li key={s.name}>{s.name}: {s.items.join(", ")}</li>
        ))}
      </ul>
    </div>
  );
}
