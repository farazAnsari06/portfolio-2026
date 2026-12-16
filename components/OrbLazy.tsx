"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Orb = dynamic(() => import("./Orb"), { ssr: false, loading: () => <div className="orb-fallback" /> });

// Loads the 3D scene only when it scrolls near the viewport, keeping the first load light.
export default function OrbLazy() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let webgl = false;
    try { webgl = !!document.createElement("canvas").getContext("webgl2"); } catch {}
    if (!webgl) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="orb-canvas" aria-hidden="true">{show ? <Orb /> : <div className="orb-fallback" />}</div>;
}
