"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const roles = [
  "AI Engineer",
  "Cloud Engineer",
  "Cyber Security Learner",
];

const skills = {
  "Cloud & DevOps": ["AWS", "GCP", "Kubernetes basics", "Cloud architecture fundamentals"],
  "AI & Machine Learning": [
    "Machine Learning",
    "Recommendation systems",
    "Predictive analytics",
    "Data preprocessing",
  ],
  Programming: ["Python (primary)", "JavaScript", "OOP", "Data structures basics"],
  Security: [
    "Networking fundamentals",
    "Secure coding",
    "Web security basics",
    "Penetration testing fundamentals",
  ],
};

const projects = [
  {
    title: "Customer Churn Prediction",
    description:
      "ML model predicting customer churn using classification and feature engineering.",
    tech: ["Python", "ML", "Pandas", "Scikit-learn"],
  },
  {
    title: "Cloud Security Monitoring System",
    description:
      "A system to monitor cloud resources for security vulnerability signals.",
    tech: ["Python", "ML"],
  },
  {
    title: "Network Vulnerability Scanner",
    description:
      "Tool to scan networks for open ports, weak passwords, and misconfigurations.",
    tech: ["Python", "Data Analysis"],
  },
  {
    title: "PyKube Practice Porta",
    description:
      "Practice portal exploring Kubernetes and cloud-native concepts using Python.",
    tech: ["Python", "Kubernetes basics"],
  },
  {
    title: "Slotify Music Platform",
    description: "Music experience with curated listening and playlist logic.",
    tech: ["JavaScript", "UI/UX"],
  },
  {
    title: "Music Composer (Python)",
    description: "Python-based composer experiment for audio sequencing.",
    tech: ["Python", "Audio"],
  },
];

const timeline = [
  {
    year: "2023",
    title: "BTech AI & ML Journey",
    detail: "Built foundations in ML, data processing, and systems thinking.",
  },
  {
    year: "2024",
    title: "Cloud & Security Focus",
    detail: "Diving into cloud architecture, automation, and secure systems.",
  },
  {
    year: "2025",
    title: "Applied AI Systems",
    detail: "Projects combining ML, cloud monitoring, and real-world deployment.",
  },
  {
    year: "2026",
    title: "AI Cloud Engineer Aspirant",
    detail: "Polishing portfolio and shipping end-to-end systems.",
  },
];

const stats = [
  { label: "Repos", value: "42+" },
  { label: "Contributions", value: "1,200+" },
  { label: "Top Languages", value: "Python · JS · SQL" },
];

function useTypewriter(words: string[], speed = 80, pause = 1100) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    const delta = isDeleting ? speed / 2 : speed;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) {
          setIsDeleting(true);
        }
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setIndex((prev) => prev + 1);
        }
      }
    }, text.length === current.length && !isDeleting ? pause : delta);

    return () => clearTimeout(timeout);
  }, [index, isDeleting, pause, speed, text, words]);

  return text;
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-10 flex flex-col gap-3">
      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
        {subtitle}
      </p>
      <h2 className="text-3xl font-semibold text-slate-50 md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

export default function Home() {
  const typed = useTypewriter(roles);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, -160]);
  const glowY = useTransform(scrollY, [0, 600], [0, -80]);

  const heroBackground = useMemo(
    () => (
      <>
        <motion.div
          style={{ y: heroY }}
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute left-[-10%] top-[-20%] h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-[120px]" />
          <div className="absolute right-[-5%] top-[15%] h-[360px] w-[360px] rounded-full bg-blue-500/20 blur-[140px]" />
          <div className="absolute bottom-[-20%] left-[35%] h-[300px] w-[300px] rounded-full bg-indigo-500/20 blur-[120px]" />
        </motion.div>
        <motion.div
          style={{ y: glowY }}
          className="pointer-events-none absolute right-[8%] top-[20%] h-[180px] w-[180px] rounded-full border border-cyan-400/40 bg-cyan-300/10 blur-2xl"
        />
      </>
    ),
    [glowY, heroY]
  );

  return (
    <div className="grain min-h-screen text-slate-100">
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative overflow-hidden"
      >
        <section
          id="home"
          className="relative flex min-h-screen items-center justify-center px-6 py-24 md:px-16"
        >
          {heroBackground}
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-14">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="flex flex-col gap-8"
            >
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
                AI Cloud Engineer Portfolio
              </p>
              <div className="space-y-6">
                <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
                  Sheikh Noushad
                  <span className="block text-gradient">AI Cloud Engineer Aspirant</span>
                </h1>
                <p className="max-w-2xl text-lg text-slate-300 md:text-xl">
                  Building AI-powered cloud systems, automation, and secure
                  applications.
                </p>
                <p className="max-w-2xl text-base text-slate-400 md:text-lg">
                  BTech AI & ML student focused on Cloud Engineering, AI systems,
                  and Cyber Security. I focus on building real-world projects
                  combining machine learning, cloud automation, and scalable
                  system design.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-6 py-2 text-sm uppercase tracking-[0.3em] text-cyan-200">
                  <span className="font-mono">{typed}</span>
                  <span className="ml-1 inline-block h-3 w-[1px] animate-pulse bg-cyan-200/80 align-middle" />
                </div>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="#projects"
                    className="glow rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:scale-[1.02]"
                  >
                    View Projects
                  </a>
                  <a
                    href="https://github.com/noushad27"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-cyan-400/40 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300 hover:bg-cyan-400/10"
                  >
                    GitHub
                  </a>
                  <a
                    href="#contact"
                    className="rounded-full border border-slate-600/60 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-400 hover:bg-white/5"
                  >
                    Contact
                  </a>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="grid gap-6 md:grid-cols-3"
            >
              {[
                "AI-powered cloud automation",
                "Secure, scalable system design",
                "Hands-on ML engineering",
              ].map((item, index) => (
                <div
                  key={item}
                  className="glass float-slow rounded-2xl px-6 py-5 text-sm text-slate-200 shadow-lg"
                  style={{ animationDelay: `${index * 0.6}s` }}
                >
                  {item}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="about" className="px-6 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <SectionHeader title="About Me" subtitle="Background" />
            <div className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8 }}
                className="space-y-6 text-lg text-slate-300"
              >
                <p>
                  I am a 20-year-old BTech student specializing in Artificial
                  Intelligence and Machine Learning. My interests lie in Cloud
                  Architecture, AI-powered systems, and Cyber Security. I focus
                  on building practical, real-world projects and continuously
                  improving my engineering skills.
                </p>
                <p>
                  I aim to bridge AI and cloud to deliver robust automation,
                  monitoring, and secure infrastructure solutions.
                </p>
              </motion.div>
              <div className="space-y-6">
                {timeline.map((item, index) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="glass rounded-2xl px-5 py-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
                        {item.year}
                      </p>
                      <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(124,246,255,0.6)]" />
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-slate-100">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="px-6 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <SectionHeader title="Skills Matrix" subtitle="Capabilities" />
            <div className="grid gap-6 md:grid-cols-2">
              {Object.entries(skills).map(([category, list]) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6 }}
                  className="glass rounded-2xl p-6"
                >
                  <h3 className="text-lg font-semibold text-slate-100">
                    {category}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {list.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-100 transition hover:border-cyan-300 hover:bg-cyan-400/20"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="px-6 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <SectionHeader title="Projects" subtitle="Selected Work" />
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="group glass relative overflow-hidden rounded-2xl p-6"
                >
                  <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-blue-500/20" />
                  </div>
                  <div className="relative z-10 flex h-full flex-col gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-300">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-slate-700/80 bg-slate-900/60 px-3 py-1 text-xs text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center gap-3">
                      <a
                        href="https://github.com/noushad27"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-cyan-400/40 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-400/10"
                      >
                        GitHub
                      </a>
                      <span className="text-xs text-slate-400">
                        Smooth reveal · Hover glow
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="stats" className="px-6 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <SectionHeader title="GitHub & Stats" subtitle="noushad27" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7 }}
              className="glass grid gap-6 rounded-3xl p-8 md:grid-cols-3"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                </div>
              ))}
              <p className="text-sm text-slate-400 md:col-span-3">
                Live GitHub stats can be wired to the API when ready. Placeholder
                values showcase layout.
              </p>
            </motion.div>
          </div>
        </section>

        <section id="contact" className="px-6 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <SectionHeader title="Contact" subtitle="Connect" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7 }}
              className="glass flex flex-col gap-6 rounded-3xl p-8 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="text-lg text-slate-200">
                  Ready to collaborate on AI, cloud automation, or secure systems.
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Let&apos;s build something reliable and futuristic.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com/noushad27"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-cyan-400/40 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300 hover:bg-cyan-400/10"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-600/60 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-400 hover:bg-white/5"
                >
                  LinkedIn
                </a>
                <a
                  href="mailto:noushad@example.com"
                  className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:scale-[1.02]"
                >
                  Email
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <footer className="px-6 py-12 text-center text-sm text-slate-500 md:px-16">
          Built by Noushad | AI Cloud Engineer in progress
        </footer>
      </motion.main>
    </div>
  );
}
