import Image from "next/image";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import StackConfig from "@/components/StackConfig";
import OrbLazy from "@/components/OrbLazy";
import ContactForm from "@/components/ContactForm";
import SmoothScroll from "@/components/SmoothScroll";
import profilePhoto from "@/assets/faraz-profile.webp";
import smile from "@/assets/faraz-smile.webp";
import { education, experience, learning, links, nav, pillars, practices, profile, projects, stats } from "@/lib/site";

const icons: Record<string, React.ReactNode> = {
  grid: (
    <svg viewBox="0 0 48 48" fill="none" strokeWidth="1.2" aria-hidden="true">
      <rect x="6" y="9" width="36" height="30" rx="4" /><path d="M6 19h36M6 29h36M18 9v30M30 9v30" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 48 48" fill="none" strokeWidth="1.2" aria-hidden="true">
      <rect x="14" y="4" width="20" height="40" rx="5" /><path d="M21 39h6" /><circle cx="24" cy="22" r="6" /><path d="M24 16v-3M30 22h3" />
    </svg>
  ),
  server: (
    <svg viewBox="0 0 48 48" fill="none" strokeWidth="1.2" aria-hidden="true">
      <circle cx="18" cy="24" r="11" /><circle cx="30" cy="24" r="11" /><path d="M24 15v18" />
    </svg>
  ),
};

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
);

export default function Page() {
  const marquee = ["React.js", "Next.js", "React Native", "TypeScript", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "WebSockets", "AG Grid", "React Flow"];
  return (
    <SmoothScroll>
      <Nav />
      <main id="main">
        <Hero />

        <section className="stats" aria-label="Highlights">
          <div className="wrap">
            {stats.map((s, i) => (
              <Reveal key={s.label} className="stat" delay={i * 0.08}>
                <div className="n">{s.value}{s.suffix && <sup>{s.suffix}</sup>}</div>
                <p>{s.label}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="craft-title">
          <div className="wrap">
            <Reveal className="head">
              <div>
                <p className="label">01 / What I do</p>
                <h2 id="craft-title">Full stack.<br /><em>Built to feel right.</em></h2>
              </div>
              <p>{profile.summary}</p>
            </Reveal>
            <div className="pillars">
              {pillars.map((p, i) => (
                <Reveal key={p.title} className="pillar" delay={i * 0.1}>
                  <span className="num">0{i + 1}</span>
                  {icons[p.icon]}
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div>
            {[...marquee, ...marquee].map((m, i) => (i % 3 === 1 ? <em key={i}>{m}</em> : <span key={i}>{m}</span>))}
          </div>
        </div>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <Reveal className="head">
              <div>
                <p className="label">02 / Selected work</p>
                <h2 id="work-title">Products I&apos;ve <em>shipped.</em></h2>
              </div>
              <p>Three production products built at Arysoft Global Services, from an enterprise data platform to two React Native apps, owned from UI architecture to API integration.</p>
            </Reveal>

            <Reveal className="job">
              <h3>{experience.title}</h3>
              <span className="co">
                <a href={experience.companyUrl} target="_blank" rel="noopener">{experience.company}</a>
              </span>
              <time className="when" dateTime={`${experience.start}/${experience.end}`}>{experience.period}</time>
            </Reveal>

            <div className="projects">
              {projects.map((p, i) => (
                <Reveal key={p.slug} delay={0.05}>
                  <TiltCard max={i === 0 ? 3 : 4}>
                    <article className="meta" aria-labelledby={`p-${p.slug}`}>
                      <span className="idx">0{i + 1} / 0{projects.length}</span>
                      <span className="kind">{p.kind}</span>
                      <h3 id={`p-${p.slug}`}>
                        <a href={p.url} target="_blank" rel="noopener" aria-label={`${p.name} (opens ${p.domain})`}>
                          {p.name} <Arrow />
                        </a>
                      </h3>
                      {p.highlight && (
                        <div className="save"><b>{p.highlight.value}</b><span>{p.highlight.label}</span></div>
                      )}
                      <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                    </article>
                    <ul>
                      {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section stack-sec" id="stack" aria-labelledby="stack-title" style={{ background: "var(--bg-2)" }}>
          <div className="wrap">
            <Reveal className="head">
              <div>
                <p className="label">03 / The stack</p>
                <h2 id="stack-title">Your product.<br /><em>My toolkit.</em></h2>
              </div>
              <p>TypeScript and React on the front, Node, Express and MongoDB behind it. Pick a layer to see the tools I use there.</p>
            </Reveal>
            <div className="stack-grid">
              <div className="orb-wrap">
                <div className="ring" /><div className="ring r2" />
                <OrbLazy />
                <span className="orb-word" aria-hidden="true">stack</span>
              </div>
              <Reveal>
                <StackConfig />
                <ul className="practices" aria-label="Engineering practices">
                  {practices.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-title">
          <div className="wrap about-grid">
            <Reveal className="photo" y={60}>
              <Image src={profilePhoto} alt="Faraz Ansari in profile, black and white photo" sizes="(max-width: 900px) 90vw, 520px" placeholder="blur" />
              <span className="tag">Based in {profile.location}</span>
            </Reveal>
            <div className="about-copy">
              <Reveal>
                <p className="label">04 / About</p>
              </Reveal>
              <Reveal>
                <h2 id="about-title">Curious by nature. <em>Sharp by practice.</em></h2>
              </Reveal>
              <Reveal>
                <p>
                  I lead with the frontend and work across the stack. I&apos;ve built custom data grids, an in-browser Excel editor and a node-based workflow canvas, and delivered production mobile apps end to end. {profile.seeking}
                </p>
              </Reveal>
              <div className="tiles">
                <Reveal className="tile" delay={0.05}>
                  <small>{learning.title} · {learning.period}</small>
                  <div className="k">250+</div>
                  <p>{learning.text}</p>
                  <div className="row">
                    <a href={links.leetcode} target="_blank" rel="noopener me">LeetCode ↗</a>
                    <a href={links.tuf} target="_blank" rel="noopener me">TUF ↗</a>
                  </div>
                </Reveal>
                <Reveal className="tile" delay={0.12}>
                  <small>Education · {education.period}</small>
                  <h3>{education.degree}</h3>
                  <p>{education.school}</p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <div className="contact-grid">
              <Reveal>
                <p className="label" style={{ color: "rgba(255,255,255,.85)" }}>05 / Let&apos;s talk</p>
                <h2 id="contact-title">Let&apos;s build<br /><em>something.</em></h2>
                <p className="lede">Hiring for a full-stack or frontend role, or have a product in mind? Tell me about it.</p>
                <address className="direct" style={{ fontStyle: "normal" }}>
                  <div>
                    <span className="avatar"><Image src={smile} alt="Faraz Ansari smiling" width={52} height={52} /></span>
                    <span>{profile.name}<br /><small style={{ opacity: 0.75 }}>Usually replies within a day</small></span>
                  </div>
                  <a href={`mailto:${profile.email}`}>✉ {profile.email}</a>
                  <a href={`tel:${profile.phoneHref}`}>☏ {profile.phone}</a>
                  <a href={links.linkedin} target="_blank" rel="noopener me">in LinkedIn ↗</a>
                </address>
              </Reveal>
              <Reveal delay={0.1}>
                <ContactForm />
              </Reveal>
            </div>

            <footer className="foot">
              <div>
                <a className="logo" href="#top">faraz<b /></a>
                <p>© {new Date().getFullYear()} {profile.name}. Designed and built in {profile.city}.</p>
              </div>
              <nav aria-label="Footer">
                {nav.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
                <a href={links.linkedin} target="_blank" rel="noopener me">LinkedIn</a>
              </nav>
            </footer>
          </div>
        </section>
      </main>
    </SmoothScroll>
  );
}
