"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Check, CircleDot, Copy, Layers3, Linkedin, Play, Send, Sparkles } from "lucide-react";
import { MotionShell } from "@/components/motion-shell";
import { Reveal } from "@/components/reveal";
import {
  identityRoles,
  navItems
} from "@/lib/site";

export default function Home() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 80, damping: 28 });
  const smoothY = useSpring(pointerY, { stiffness: 80, damping: 28 });
  const photoX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const photoY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  return (
    <MotionShell>
      <div className="noise" />
      <div
        className="relative min-h-screen overflow-hidden bg-cloud text-ink"
        onMouseMove={(event) => {
          pointerX.set(event.clientX / window.innerWidth - 0.5);
          pointerY.set(event.clientY / window.innerHeight - 0.5);
        }}
      >
        <SiteNav />
        <section id="home" className="relative min-h-[96vh] overflow-hidden">
          <motion.div
            className="absolute inset-0"
            style={{ x: photoX, y: photoY, scale: 1.035 }}
          >
            <Image
              src="/images/ivy-profile.webp"
              alt="IVY holding a camera above a city skyline"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[78%_center] md:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/28 via-white/4 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/28 via-transparent to-transparent" />
          </motion.div>

          <div className="section-shell relative z-10 flex min-h-[96vh] items-center pb-16 pt-28">
            <motion.div
              className="pointer-events-none hidden items-center gap-5 text-white/80 [writing-mode:vertical-rl] md:absolute md:left-6 md:top-1/2 md:flex md:-translate-y-1/2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
            >
              <span className="text-3xl font-black uppercase tracking-normal">Portfolio 2026</span>
              <span className="h-16 w-px bg-white/70" />
            </motion.div>

            <div className="max-w-5xl md:pl-24">
              <motion.p
                className="mb-5 flex items-center gap-3 text-sm font-black uppercase tracking-[0.18em] text-white"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.65 }}
              >
                <CircleDot className="h-4 w-4" />
                Creative portfolio
              </motion.p>
              <motion.h1
                className="max-w-[820px] text-[clamp(5.2rem,14vw,13rem)] font-black uppercase leading-[0.72] tracking-normal text-white"
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                IVY
              </motion.h1>
              <motion.div
                className="mt-5 flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 text-xl font-black text-white md:text-[1.7rem]"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.75 }}
              >
                {identityRoles.map((role, index) => (
                  <span key={role} className="flex items-center gap-4">
                    {role}
                    {index < identityRoles.length - 1 ? (
                      <span className="text-portfolio">|</span>
                    ) : null}
                  </span>
                ))}
              </motion.div>
              <motion.div
                className="mt-10 flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.62, duration: 0.7 }}
              >
                <a
                  href="#about"
                  className="focus-ring inline-flex items-center gap-3 rounded-md bg-white px-5 py-3 text-sm font-black uppercase text-ink transition hover:-translate-y-1 hover:bg-portfolio hover:text-white"
                >
                  About Me
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#work"
                  className="focus-ring inline-flex items-center gap-3 rounded-md border border-white/80 px-5 py-3 text-sm font-black uppercase text-white transition hover:-translate-y-1 hover:bg-white hover:text-ink"
                >
                  My Work
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        <AboutSection />
        <WorkSection />
        <YouTubeSection />
        <ContactSection />
      </div>
    </MotionShell>
  );
}

function SiteNav() {
  return (
    <motion.header
      className="fixed left-0 right-0 top-4 z-40 px-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-5 py-3">
        <a href="#home" className="focus-ring text-lg font-black uppercase text-white transition hover:text-ink">
          IVY
        </a>
        <div className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-md px-3 py-2 text-xs font-black uppercase text-white transition hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:-translate-y-0.5 hover:text-ink"
          aria-label="Go to contact"
        >
          <Send className="h-4 w-4" />
        </a>
      </nav>
    </motion.header>
  );
}

function SectionHeader({
  eyebrow,
  title,
  body,
  inverted = false,
  outlined = false
}: {
  eyebrow: string;
  title: string;
  body: string;
  inverted?: boolean;
  outlined?: boolean;
}) {
  return (
    <Reveal className="mb-12 max-w-5xl">
      {eyebrow ? (
        <p
          className={`mb-5 text-sm font-black uppercase tracking-[0.2em] ${
            inverted ? "text-portfolio" : "text-portfolio"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-[clamp(4rem,9vw,8.5rem)] font-black uppercase leading-[0.82] tracking-normal ${
          outlined
            ? "text-transparent [-webkit-text-stroke:2px_#08263a]"
            : inverted
              ? "text-white"
              : "text-ink"
        }`}
      >
        {title}
      </h2>
      <p className={`mt-6 max-w-3xl text-xl leading-8 ${inverted ? "text-white/82" : "text-ink/78"}`}>
        {body}
      </p>
    </Reveal>
  );
}

function AboutSection() {
  const professionalHighlights = [
    "Content strategy",
    "Video production",
    "Graphic design",
    "Stakeholder coordination",
    "Digital marketing"
  ];

  const youtubeHighlights = [
    "80,500+ subscribers",
    "Narrative storytelling",
    "Audience retention",
    "AI filmmaking",
    "Creative workflows"
  ];

  const technicalGroups = [
    {
      title: "Design & Creative Production",
      items: ["Photoshop", "Illustrator", "InDesign", "Lightroom", "Figma", "Canva"]
    },
    {
      title: "Video Production",
      items: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Filmora", "CapCut"]
    },
    {
      title: "AI Creative Technologies",
      items: ["ComfyUI", "Midjourney", "Flow", "WAN", "Gemini", "Veo", "Kling", "ElevenLabs", "Suno"]
    },
    {
      title: "Strategy & Analytics",
      items: ["YouTube Studio", "Google Analytics 4", "Meta Business Suite", "TikTok Insights"]
    }
  ];

  const featuredSoftware = ["Ps", "Ai", "Pr", "Ae"];

  return (
    <section id="about" className="relative bg-cloud px-4 py-24 md:py-32">
      <div className="section-shell">
        <SectionHeader
          eyebrow=""
          title="About Me"
          body="A quick interactive gateway into the main parts of my work: professional content production, independent YouTube projects, and the technical stack behind the storytelling."
        />
        <div className="grid gap-14 md:gap-20">
          <Reveal>
            <motion.a
              href="#work"
              className="group relative block overflow-hidden border border-portfolio/55 bg-transparent p-8 text-ink md:p-12"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
            >
              <div className="relative z-10 grid gap-12 lg:grid-cols-[0.95fr_1fr] lg:items-end">
                <div>
                    <h3 className="text-4xl font-black uppercase leading-[0.9] md:text-6xl">
                      <span className="text-portfolio">Professional</span>{" "}
                      <span className="text-ink">Work</span>
                    </h3>
                    <span className="mt-8 inline-flex items-center gap-3 rounded-md bg-ink px-4 py-3 text-xs font-black uppercase tracking-[0.08em] text-white">
                      Open Professional Work
                      <ArrowRight className="h-4 w-4" />
                    </span>
                </div>
                <div>
                  <p className="text-lg font-bold leading-7 text-ink">
                    Digital Designer & Social Media Content Producer
                  </p>
                  <p className="mt-4 text-base font-medium leading-8 text-portfolio">
                    At EduYoung Australia, I create and manage multimedia content for Thai students
                    exploring study opportunities in Australia.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {professionalHighlights.map((item) => (
                      <motion.span
                        key={item}
                        className="rounded-md border border-portfolio px-3 py-2 text-[0.68rem] font-black uppercase tracking-[0.12em] text-ink"
                        whileHover={{ scale: 1.08, y: -3, backgroundColor: "rgba(127, 166, 192, 0.14)" }}
                        transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.a>
          </Reveal>

          <Reveal delay={0.08}>
            <motion.div
              className="group relative block overflow-hidden border border-portfolio/55 bg-transparent p-8 text-ink md:p-12"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
            >
              <motion.div
                className="absolute right-10 top-10 flex h-20 w-20 items-center justify-center rounded-full border border-portfolio/45 text-portfolio"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Play className="h-6 w-6 fill-current" />
              </motion.div>
              <div className="relative z-10 grid gap-12">
                <div>
                  <h3 className="max-w-4xl text-4xl font-black uppercase leading-[0.9] md:text-6xl">
                    <span className="block">Independent</span>
                    <span className="block">
                      <span className="text-portfolio">YouTube</span> Projects
                    </span>
                  </h3>
                  <p className="mt-5 text-lg font-bold leading-7 text-portfolio">
                    Founder & Content Creator
                  </p>
                  <p className="mt-4 max-w-3xl text-base font-medium leading-8 text-ink/70">
                    I independently develop and manage channels as creative laboratories for
                    storytelling, audience growth, and emerging media technologies.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-black uppercase tracking-[0.12em] text-ink/78">
                    {youtubeHighlights.map((item, index) => (
                      <span key={item} className="inline-flex items-center gap-3">
                        {item}
                        {index < youtubeHighlights.length - 1 ? (
                          <span className="text-portfolio">|</span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center gap-5 rounded-md border border-portfolio/35 bg-transparent p-5">
                    <a
                      href="https://www.youtube.com/@sirisimsstudio"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open Siri Sims Studio on YouTube"
                      className="focus-ring shrink-0 rounded-full transition hover:scale-105"
                    >
                      <Image
                        src="/images/siri-sims-logo.webp"
                        alt="Siri Sims Studio logo"
                        width={72}
                        height={72}
                        className="h-14 w-14 rounded-full object-cover opacity-90"
                      />
                    </a>
                    <div>
                      <h4 className="flex items-center gap-2 text-lg font-black uppercase leading-tight text-portfolio">
                        <span className="inline-flex h-[1em] w-[1.45em] items-center justify-center rounded-[0.22em] bg-red-600 text-white">
                          <Play className="h-[0.52em] w-[0.52em] fill-current" />
                        </span>
                        Siri Sims Studio
                      </h4>
                      <p className="mt-2 text-sm font-medium leading-6 text-ink/68">
                        Cinematic long-form stories, audience retention, and narrative worlds.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 rounded-md border border-portfolio/35 bg-transparent p-5">
                    <a
                      href="https://www.youtube.com/@siristudiotv"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open Siri Studio TV on YouTube"
                      className="focus-ring shrink-0 rounded-full transition hover:scale-105"
                    >
                      <Image
                        src="/images/siri-studio-tv-logo.webp"
                        alt="Siri Studio TV logo"
                        width={72}
                        height={72}
                        className="h-14 w-14 rounded-full object-cover opacity-90"
                      />
                    </a>
                    <div>
                      <h4 className="flex items-center gap-2 text-lg font-black uppercase leading-tight text-portfolio">
                        <span className="inline-flex h-[1em] w-[1.45em] items-center justify-center rounded-[0.22em] bg-red-600 text-white">
                          <Play className="h-[0.52em] w-[0.52em] fill-current" />
                        </span>
                        Siri Studio TV
                      </h4>
                      <p className="mt-2 text-sm font-medium leading-6 text-ink/68">
                        AI visuals, video, voice, audio, editing, and production experiments.
                      </p>
                    </div>
                  </div>
                </div>
                <a
                  href="#youtube"
                  className="focus-ring inline-flex w-fit items-center gap-3 rounded-md border border-portfolio px-4 py-3 text-xs font-black uppercase tracking-[0.08em] text-portfolio transition hover:-translate-y-1 hover:bg-portfolio hover:text-white"
                >
                  Open YouTube Projects
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </Reveal>

          <Reveal delay={0.16}>
            <motion.div
              className="relative overflow-hidden border border-portfolio/55 bg-transparent p-8 text-ink md:p-12"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
            >
              <div className="relative z-10 grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
                <div>
                  <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-md border border-portfolio text-portfolio">
                    <Layers3 className="h-6 w-6" />
                  </div>
                  <h3 className="text-4xl font-black uppercase leading-[0.9] md:text-6xl">
                    Technical <span className="text-portfolio">Stack</span>
                  </h3>
                  <div className="mt-8 flex items-center gap-3 text-sm font-black uppercase tracking-[0.16em] text-portfolio">
                    <Sparkles className="h-4 w-4" />
                    Design + Video + AI + Analytics
                  </div>
                </div>
                <div className="grid content-start gap-4 md:grid-cols-2">
                    {technicalGroups.map((group) => (
                      <div
                        key={group.title}
                         className="rounded-md border-l-2 border-portfolio bg-transparent px-4 py-4 text-left"
                      >
                        <h4 className="text-sm font-black uppercase tracking-[0.16em] text-portfolio">
                          {group.title}
                        </h4>
                        <p className="mt-2 text-sm font-medium leading-7 text-ink/66">
                          {group.items.join(", ")}
                        </p>
                      </div>
                    ))}
                    <div className="flex w-full items-center justify-between gap-3">
                      {featuredSoftware.map((software) => (
                        <motion.div
                          key={software}
                          className="flex h-14 w-14 items-center justify-center rounded-md border border-portfolio text-lg font-black text-portfolio"
                          whileHover={{ y: -4, scale: 1.06 }}
                          transition={{ type: "spring", stiffness: 320, damping: 18 }}
                          aria-label={software}
                        >
                          {software}
                        </motion.div>
                      ))}
                    </div>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function WorkSection() {
  const professionalPoints = [
    "Developed content strategies targeting Thai students interested in studying in Australia.",
    "Produced educational and marketing content covering study pathways, visa information, education providers, and student life.",
    "Managed end-to-end multimedia production across video, social media, digital, and print channels.",
    "Collaborated with universities, colleges, students, presenters, and industry representatives to create informative and engaging content.",
    "Delivered social media campaigns, marketing materials, event collateral, and promotional assets across multiple platforms.",
    "Applied SEO, audience analytics, and content optimisation techniques to improve reach, engagement, and business outcomes.",
    "Coordinated content projects from planning through production, publication, and performance evaluation."
  ];
  const firstColumn = professionalPoints.slice(0, 4);
  const secondColumn = professionalPoints.slice(4);
  const growthNotes = [
    "Campaign: End-to-end video production for prospective Thai students in Australia.",
    "Social Strategy: Tailored Reels & TikTok content for Thai Gen Z audiences.",
    "Optimisation: Maximised organic reach via YouTube algorithm & SEO strategies.",
    "Data-Driven: Refined video pacing and CTR/Retention using audience analytics.",
    "Approach: cinematic storytelling focused on engagement and brand consistency."
  ];
  const selectedVideos = [
    {
      title: "Everthought College",
      url: "https://youtu.be/tjarOVEkG1k",
      image: "/images/eduyoung-yt-1.webp"
    },
    {
      title: "My UQ Life",
      url: "https://youtu.be/rpbNqS8XRHA",
      image: "/images/eduyoung-yt-2.webp"
    },
    {
      title: "Commonwealth Bank Reel",
      url: "https://shorturl.at/2sQJi",
      image: "/images/eduyoung-tiktok.webp"
    },
    {
      title: "Griffith University Reel",
      url: "https://shorturl.at/AviTE",
      image: "/images/eduyoung-ig-reels.webp"
    }
  ];
  const selectedVideoLinks = {
    tiktok:
      "https://www.tiktok.com/@eduyoungth/video/7527575077697703188?_r=1&_d=secCgYIASAHKAESPgo8mWA0STICc8qWJNJnOv95gmZUWBsP9Lns2RS65MGenk%2Bf5wObvlnqn9ZrDTzqzsff3eS9U%2Bzro1KoKpyPGgA%3D&_svg=1&biz_cover_on=1&checksum=b98414c8e48b0784c009b3e9b5005cb33cadcabfe3a96f4564994c00f9b77db6&item_author_type=2&link_reflow_popup_iteration_sharer=%7B%22click_empty_to_play%22%3A1%2C%22dynamic_cover%22%3A1%2C%22follow_to_play_duration%22%3A-1.0%2C%22profile_clickable%22%3A1%7D&og_size_on=1&panel_source_v2=share_panel&preview_pb=0&reflow_page_type=1&reflow_sign_scene=1&rgssign=2.1.I0tK-kL35gkAa0-4GhjjuA&sec_user_id=MS4wLjABAAAANRGBz3-qLna9wS6XHclURnuhhxzxDQ2lF0Ivkww5Sj9XskDIkuPNqyTNn3x5nS7m&share_app_id=1233&share_enter_from=others_homepage&share_item_id=7527575077697703188&share_link_id=2b19d144-f6bb-43c2-a6a7-19f32b4ecd1f&share_region=AU&share_scene=2&sharer_language=en&social_share_type=0&source=h5_m&sp_level=1&sp_root_d=secCgYIASAHKAESPgo8mWA0STICc8qWJNJnOv95gmZUWBsP9Lns2RS65MGenk%2Bf5wObvlnqn9ZrDTzqzsff3eS9U%2Bzro1KoKpyPGgA%3D&sp_root_share_link_id=2b19d144-f6bb-43c2-a6a7-19f32b4ecd1f&sp_root_u=d57ak45g2f4cbm&timestamp=1780811895&u_code=d57ak45g2f4cbm&ug_btm=b5836%2Cb2878&ugbiz_name=MAIN&user_id=6669166116458708998&utm_campaign=client_share&utm_medium=android&utm_source=copy",
    instagram: "https://www.instagram.com/reel/DOVk9i3CXw-/?igsh=MWo4M205MmV0YjlrdQ%3D%3D",
    uq: "https://youtu.be/rpbNqS8XRHA?si=gUeKFJMWoj99JgOm",
    everthought: "https://youtu.be/tjarOVEkG1k?si=04EyjsNMJ4KRko7y"
  };
  return (
    <section id="work" className="relative bg-cloud px-4 py-24 text-ink md:py-32">
      <div className="section-shell">
        <Reveal className="mb-12 max-w-6xl">
          <p className="mb-5 text-sm font-black uppercase tracking-[0.2em] text-portfolio">
            Professional Work
          </p>
          <h2 className="max-w-5xl text-[clamp(3rem,14vw,9rem)] font-black uppercase leading-[0.86] tracking-normal text-ink">
            Professional Work
          </h2>
          <div className="mt-2 grid max-w-5xl gap-4 md:grid-cols-[0.95fr_1.05fr] md:items-start">
            <div>
              <p className="text-2xl font-black leading-tight text-portfolio md:text-4xl">
                Digital Designer & Social Media Content Producer
              </p>
            </div>
            <div className="flex justify-start md:justify-end">
              <Image
                src="/images/eduyoung-migration-logo.webp"
                alt="EduYoung Australia Education Migration logo"
                width={420}
                height={160}
                className="h-auto w-full max-w-xs object-contain md:max-w-sm"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-md border border-portfolio/55 bg-white/78 p-6 md:p-10">
            <div className="grid gap-8 lg:grid-cols-2">
              {[firstColumn, secondColumn].map((column, columnIndex) => (
                <div key={columnIndex} className="grid gap-4">
                  {column.map((point, index) => (
                    <motion.div
                      key={point}
                      className="group grid grid-cols-[18px_1fr] gap-4 rounded-md border-l-2 border-portfolio bg-cloud/70 p-4"
                      whileHover={{ x: 6, backgroundColor: "rgba(127, 166, 192, 0.12)" }}
                      transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    >
                      <span className="pt-2 text-xl font-black leading-none text-portfolio">
                        •
                      </span>
                      <p className="text-base font-semibold leading-7 text-ink/78">{point}</p>
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-20 overflow-hidden bg-ink text-white">
            <div className="relative min-h-[620px]">
              <Image
                src="/images/work-profile.webp"
                alt="IVY working with social media growth panels in a city"
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/34 to-ink/6" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/48 via-transparent to-transparent" />
              <div className="relative z-10 grid min-h-[620px] content-between gap-12 p-6 md:p-12">
                <div className="max-w-2xl">
                  <p className="mb-3 text-sm font-black uppercase tracking-[0.14em] text-softblue md:text-base">
                    Video Producer & Content Lead
                  </p>
                  <h3 className="text-[clamp(2.7rem,5.3vw,5.15rem)] font-black uppercase leading-[0.84] tracking-normal">
                    Video &
                    <span className="block">Digital</span>
                    <span className="block text-softblue">Growth</span>
                  </h3>
                </div>
                <div className="grid gap-8 lg:grid-cols-[0.46fr_1fr] lg:items-end">
                  <div className="max-w-xs">
                    <div className="inline-grid grid-cols-[auto_auto] items-end gap-x-3">
                      <span className="text-6xl font-black leading-none text-softblue drop-shadow-[0_4px_10px_rgba(8,38,58,0.22)] md:text-[5.8rem]">
                        +945
                      </span>
                      <span className="pb-1 text-4xl font-black leading-none text-softblue drop-shadow-[0_4px_10px_rgba(8,38,58,0.22)] md:text-[4.3rem]">
                        %
                      </span>
                      <span className="col-span-2 mt-1 text-lg font-black uppercase leading-none md:text-xl">
                        Subscriber Growth
                      </span>
                      <span className="col-span-2 mt-1 block text-lg font-black uppercase leading-tight text-white/70 md:text-xl">
                        (EduYoung)
                      </span>
                    </div>
                  </div>
                  <div className="grid w-full max-w-[610px] justify-items-stretch gap-3 lg:justify-self-end">
                    {growthNotes.map((note) => (
                      <motion.div
                        key={note}
                        className="w-full rounded-md border-l-2 border-softblue bg-white/10 px-3 py-2 text-xs font-bold leading-5 backdrop-blur-md md:text-sm md:leading-5"
                        whileHover={{ x: 6, backgroundColor: "rgba(255,255,255,0.17)" }}
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      >
                        {note}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="px-0 py-16 text-ink md:py-24">
            <h3 className="max-w-4xl text-[clamp(2rem,3.8vw,3.6rem)] font-black uppercase leading-[0.86] tracking-normal">
              <span className="text-portfolio">Selected</span>
              <span className="block text-ink">Videos</span>
            </h3>

            <div className="mx-auto mt-12 grid max-w-6xl items-stretch gap-7 lg:grid-cols-[0.9fr_0.9fr_1.35fr]">
              <motion.a
                href={selectedVideoLinks.tiktok}
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-[9/16] overflow-hidden shadow-[8px_12px_18px_rgba(8,38,58,0.24)]"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
              >
                <Image
                  src="/images/selected-reel-bank.webp"
                  alt="Commonwealth Bank TikTok reel"
                  fill
                  sizes="(min-width: 1024px) 24vw, 90vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </motion.a>

              <motion.a
                href={selectedVideoLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-[9/16] overflow-hidden shadow-[8px_12px_18px_rgba(8,38,58,0.24)]"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
              >
                <Image
                  src="/images/selected-reel-griffith.webp"
                  alt="Griffith University Instagram reel"
                  fill
                  sizes="(min-width: 1024px) 24vw, 90vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </motion.a>

              <div className="grid gap-7 lg:h-full lg:grid-rows-2">
                <motion.a
                  href={selectedVideoLinks.uq}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative aspect-video overflow-hidden shadow-[8px_12px_18px_rgba(8,38,58,0.24)] lg:aspect-auto lg:min-h-0"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <Image
                    src="/images/eduyoung-yt-1.webp"
                    alt="Everthought College selected video"
                    fill
                    sizes="(min-width: 1024px) 42vw, 90vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </motion.a>
                <motion.a
                  href={selectedVideoLinks.everthought}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative aspect-video overflow-hidden shadow-[8px_12px_18px_rgba(8,38,58,0.24)] lg:aspect-auto lg:min-h-0"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <Image
                    src="/images/eduyoung-yt-2.webp"
                    alt="My UQ Life selected video"
                    fill
                    sizes="(min-width: 1024px) 42vw, 90vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </motion.a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="grid gap-12 px-0 py-20 md:grid-cols-[0.92fr_1fr] md:items-end md:py-28">
            <div>
              <p className="mb-5 text-sm font-black uppercase tracking-[0.18em] text-ink">
                In-house Graphic Designer
              </p>
              <h3 className="text-[clamp(3.5rem,7vw,7.5rem)] font-black uppercase leading-[0.82] tracking-normal">
                <span className="text-ink">Graphic</span>{" "}
                <span className="text-portfolio">Design</span>
                <span className="block text-ink">& Print</span>
              </h3>
              <p className="mt-5 max-w-2xl text-2xl font-black uppercase leading-tight text-ink">
                Contemporary & High Street Style Marketing Materials
              </p>
            </div>

            <div className="grid gap-4 rounded-md border-l-2 border-portfolio pl-6 text-lg font-medium leading-8 text-portfolio md:pl-8">
              <p>Focus: High-Volume Brand Production</p>
              <p>Delivered 40+ design assets monthly for digital and print campaigns.</p>
              <p>Designed signage and booth materials for major education fairs.</p>
              <p>Approach: Precision, speed, and visual consistency across all assets.</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="px-0 pb-24 text-ink md:pb-32">
            <h3 className="max-w-4xl text-[clamp(2rem,3.8vw,3.6rem)] font-black uppercase leading-[0.86] tracking-normal">
              <span className="text-ink">Selected</span>
              <span className="block text-portfolio">Social Media</span>
              <span className="block text-ink">Ads Design</span>
            </h3>

            <div className="mx-auto mt-12 grid max-w-6xl gap-8">
              <div className="grid gap-8 md:grid-cols-2">
                <motion.div
                  className="relative aspect-[4/5] overflow-hidden shadow-[8px_12px_18px_rgba(8,38,58,0.16)]"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <Image
                    src="/images/social-ad-australia-2026.webp"
                    alt="Australia 2026 study planning social media ad"
                    fill
                    sizes="(min-width: 1024px) 42vw, 90vw"
                    className="object-cover"
                  />
                </motion.div>
                <motion.div
                  className="relative aspect-[4/5] overflow-hidden shadow-[8px_12px_18px_rgba(8,38,58,0.16)]"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <Image
                    src="/images/social-ad-no-ielts.webp"
                    alt="No IELTS 7 nursing pathway social media ad"
                    fill
                    sizes="(min-width: 1024px) 42vw, 90vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <motion.div
                  className="relative aspect-square overflow-hidden shadow-[8px_12px_18px_rgba(8,38,58,0.16)]"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <Image
                    src="/images/social-ad-scholarship.webp"
                    alt="Griffith scholarship social media ad designs"
                    fill
                    sizes="(min-width: 1024px) 42vw, 90vw"
                    className="object-cover"
                  />
                </motion.div>
                <motion.div
                  className="relative aspect-square overflow-hidden shadow-[8px_12px_18px_rgba(8,38,58,0.16)]"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <Image
                    src="/images/social-ad-greenwich.webp"
                    alt="Greenwich College social media ad designs"
                    fill
                    sizes="(min-width: 1024px) 42vw, 90vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}

function YouTubeSection() {
  const brandPartners = [
    { name: "Wondershare", image: "/images/partner-wondershare.webp", className: "max-h-12" },
    { name: "EA", image: "/images/partner-ea.webp", className: "max-h-16" },
    { name: "Love and Deepspace", image: "/images/partner-love-deepspace.webp", className: "max-h-16" },
    { name: "Infinity Nikki", image: "/images/partner-infinity-nikki.webp", className: "max-h-16" },
    { name: "Alan Walker", image: "/images/partner-alan-walker.webp", className: "max-h-20" }
  ];

  return (
    <section id="youtube" className="relative bg-cloud px-4 py-24 md:py-32">
      <div className="section-shell">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[1fr_0.36fr] lg:items-start">
            <div>
              <h2 className="text-[clamp(4rem,9vw,7.8rem)] font-black uppercase leading-[0.82] tracking-normal text-ink">
                YouTube
                <span className="block text-portfolio">Channels</span>
              </h2>

              <div className="mt-12 max-w-4xl space-y-5 text-2xl leading-9 text-ink md:text-[1.7rem] md:leading-10">
                <p>
                  <span className="font-black">Game-based cinematic storytelling:</span>{" "}
                  Storytelling using game assets and cinematic production techniques.
                </p>
                <p>
                  <span className="font-black">End-to-End Production:</span> Directing entire
                  workflows from storyboarding and cinematography to post-production and SEO.
                </p>
                <p>
                  <span className="font-black">Platform Growth:</span> Scaled a niche digital
                  platform from <span className="font-black">zero to 80K+ subscribers</span>{" "}
                  through strong audience retention and storytelling.
                </p>
                <p>
                  <span className="font-black">Audience & Global Reach</span>
                  <span className="block">
                    Core: Global Young Adults (Gen Z & Millennials).
                  </span>
                  <span className="block">
                    Top Regions: #1 USA, #2 Indonesia, #3 Philippines.
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center pt-4 text-center lg:pt-28">
              <Image
                src="/images/youtube-siri-sims.webp"
                alt="Siri Sims Studio logo"
                width={220}
                height={220}
                className="h-44 w-44 rounded-full object-cover shadow-[0_10px_28px_rgba(8,38,58,0.24)] md:h-56 md:w-56"
              />
              <a
                href="https://www.youtube.com/@sirisimsstudio"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-base font-black uppercase text-ink transition hover:text-portfolio"
              >
                <span className="inline-flex h-5 w-7 items-center justify-center rounded-[4px] bg-red-600">
                  <Play className="h-3 w-3 fill-white text-white" />
                </span>
                @SIRISIMSSTUDIO
              </a>
              <p className="mt-2 text-5xl font-black leading-none text-ink md:text-6xl">80.5K</p>
              <p className="text-xl font-black leading-none text-ink">subscribers</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-16">
            <h3 className="mb-6 text-[clamp(1.8rem,3vw,2.8rem)] font-black leading-none text-ink">
              Brand Partnership:
            </h3>
            <div className="flex flex-wrap items-center justify-between gap-x-9 gap-y-6 border-t border-portfolio/35 pt-6 md:flex-nowrap">
              {brandPartners.map((partner) => (
                <div key={partner.name} className="flex min-h-16 flex-1 items-center justify-center">
                  <Image
                    src={partner.image}
                    alt={`${partner.name} logo`}
                    width={220}
                    height={88}
                    className={`w-auto object-contain ${partner.className}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-28 border-t border-portfolio/35 pt-20 md:pt-28">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1fr] lg:items-center">
              <div>
                <h3 className="text-[clamp(2.2rem,4.4vw,4rem)] font-black uppercase leading-[0.9] text-ink">
                  Cinematic
                  <span className="block text-portfolio">Storytelling</span>
                </h3>

                <motion.a
                  href="https://www.youtube.com/@sirisimsstudio"
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-12 block overflow-hidden rounded-[4px] bg-white shadow-[8px_12px_20px_rgba(8,38,58,0.16)]"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src="/images/siri-video-top.webp"
                      alt="Dear My Duke Sims 4 cinematic story video"
                      fill
                      sizes="(min-width: 1024px) 48vw, 90vw"
                      className="object-contain transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </motion.a>

                <a
                  href="https://www.youtube.com/@sirisimsstudio"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-4 text-2xl font-black text-ink transition hover:text-portfolio"
                >
                  Link to YouTube Channel &gt;
                  <span className="inline-flex h-9 w-12 items-center justify-center rounded-[7px] bg-red-600">
                    <Play className="h-5 w-5 fill-white text-white" />
                  </span>
                </a>
              </div>

              <div className="grid gap-10 lg:pl-8">
                {[
                  {
                    src: "/images/siri-video-bottom.webp",
                    alt: "The Duke's Arranged Wife Sims 4 cinematic story video"
                  },
                  {
                    src: "/images/siri-video-main.webp",
                    alt: "Tease Your Heart Sims 4 cinematic story video"
                  }
                ].map((video) => (
                  <motion.a
                    key={video.src}
                    href="https://www.youtube.com/@sirisimsstudio"
                    target="_blank"
                    rel="noreferrer"
                    className="group block overflow-hidden rounded-[4px] bg-white shadow-[8px_12px_20px_rgba(8,38,58,0.16)]"
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={video.src}
                        alt={video.alt}
                        fill
                        sizes="(min-width: 1024px) 44vw, 90vw"
                        className="object-contain transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-28 border-t border-portfolio/35 pt-20 md:pt-28">
            <div className="grid gap-12 lg:grid-cols-[1fr_0.42fr] lg:items-start">
              <div>
                <h3 className="text-[clamp(2.4rem,5vw,4.8rem)] font-black uppercase leading-[0.9] tracking-normal">
                  <span className="text-ink">AI Innovation</span>
                  <span className="block text-portfolio">Sandbox</span>
                </h3>

                <div className="mt-10 max-w-4xl text-2xl font-medium leading-9 text-ink md:text-[1.7rem] md:leading-10">
                  <p>
                    <span className="font-black">Focus:</span> AI-Integrated Production
                  </p>
                  <p className="mt-2 font-black">Key Deliverables:</p>
                  <ul className="mt-2 space-y-1">
                    <li>Testing and integrating AI tools into production workflows.</li>
                    <li>
                      Using Node-based (ComfyUI) and web-based AI for high-fidelity image and
                      video assets.
                    </li>
                    <li>
                      Combining AI-generated content with manual editing, custom voice-overs,
                      and complex sound design (SFX).
                    </li>
                  </ul>
                  <p className="mt-3">
                    <span className="font-black">AI Ecosystem:</span> ComfyUI, Midjourney, Gemini,
                    Flow, WAN, Kling, ElevenLabs, Suno.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center lg:pt-8">
                <Image
                  src="/images/youtube-siri-studio-tv.webp"
                  alt="Siri Studio TV profile image"
                  width={240}
                  height={240}
                  className="h-44 w-44 rounded-full object-cover shadow-[0_10px_28px_rgba(8,38,58,0.18)] md:h-56 md:w-56"
                />
                <a
                  href="https://www.youtube.com/@siristudiotv"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-base font-black uppercase text-ink transition hover:text-portfolio"
                >
                  <span className="inline-flex h-5 w-7 items-center justify-center rounded-[4px] bg-red-600">
                    <Play className="h-3 w-3 fill-white text-white" />
                  </span>
                  @SIRISTUDIOTV
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-28 border-t border-portfolio/35 pt-20 md:pt-28">
            <div className="grid gap-14 lg:grid-cols-[0.94fr_1fr] lg:items-start">
              <div>
                <h3 className="text-[clamp(3rem,5.6vw,5.6rem)] font-black uppercase leading-[0.86] tracking-normal text-ink">
                  AI Movie
                  <span className="block text-portfolio">Content</span>
                </h3>

                <motion.a
                  href="https://www.youtube.com/@siristudiotv"
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-12 block overflow-hidden rounded-[4px] bg-white shadow-[8px_12px_20px_rgba(8,38,58,0.14)]"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src="/images/siri-tv-movie.webp"
                      alt="Why is He Following Me AI movie YouTube video"
                      fill
                      sizes="(min-width: 1024px) 46vw, 90vw"
                      className="object-contain transition duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </motion.a>

                <a
                  href="https://www.youtube.com/@siristudiotv"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-4 text-2xl font-black text-ink transition hover:text-portfolio"
                >
                  Link to YouTube Channel &gt;
                  <span className="inline-flex h-9 w-12 items-center justify-center rounded-[7px] bg-red-600">
                    <Play className="h-5 w-5 fill-white text-white" />
                  </span>
                </a>
              </div>

              <div className="lg:pt-[8.6rem]">
                <motion.div
                  className="overflow-hidden rounded-[4px] bg-white shadow-[8px_12px_20px_rgba(8,38,58,0.14)]"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src="/images/siri-tv-editing.webp"
                      alt="DaVinci Resolve timeline for AI footage editing"
                      fill
                      sizes="(min-width: 1024px) 46vw, 90vw"
                      className="object-contain transition duration-500 hover:scale-[1.02]"
                    />
                  </div>
                </motion.div>

                <div className="mt-8 text-center text-ink">
                  <p className="text-2xl font-black leading-tight md:text-3xl">
                    AI Footage Editing
                  </p>
                  <p className="mt-2 text-xl font-medium leading-7 md:text-2xl md:leading-8">
                    DaVinci Resolve Upscaling to
                    <span className="block">Maximum Resolutions</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactSection() {
  const email = "pensiri.mahat@gmail.com";
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="relative min-h-[92vh] overflow-hidden bg-ink text-white">
      <Image
        src="/images/contact-profile.webp"
        alt="IVY standing on a city crosswalk with a camera"
        fill
        sizes="100vw"
        className="scale-x-[-1] object-cover object-[43%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/62 via-ink/18 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/38 via-transparent to-transparent" />

      <div className="section-shell relative z-10 flex min-h-[92vh] items-start px-4 pb-24 pt-28 md:pb-32 md:pt-40">
        <Reveal>
          <div className="max-w-[54rem]">
            <h2 className="text-[clamp(3.4rem,7.2vw,7rem)] font-black uppercase leading-[0.82] tracking-normal text-white drop-shadow-[0_6px_16px_rgba(0,0,0,0.26)]">
              Contact.
            </h2>

            <div className="mt-6 grid max-w-[42rem] gap-3 text-white">
              <button
                type="button"
                onClick={copyEmail}
                className="focus-ring group flex w-fit items-center gap-3 text-left text-[clamp(1.1rem,2vw,2rem)] font-black leading-none transition hover:text-portfolio"
              >
                <span>{email}</span>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/70 bg-white/10 backdrop-blur-sm transition group-hover:border-portfolio group-hover:bg-portfolio">
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </span>
              </button>

              <a
                href="https://www.linkedin.com/in/pensirim/"
                target="_blank"
                rel="noreferrer"
                className="focus-ring group flex w-fit items-center gap-3 text-[clamp(1.1rem,2vw,2rem)] font-black leading-none transition hover:text-portfolio"
              >
                <span>LinkedIn: @pensirim</span>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/70 bg-white/10 backdrop-blur-sm transition group-hover:border-portfolio group-hover:bg-portfolio">
                  <Linkedin className="h-4 w-4" />
                </span>
              </a>

              <div className="mt-2 h-px w-full max-w-md bg-white/42" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
