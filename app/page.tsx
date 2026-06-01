"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[#030303] text-white">

      {/* ================================= */}
      {/* ANIMATED BACKGROUND */}
      {/* ================================= */}

      <div className="absolute inset-0 -z-10 overflow-hidden">

        {/* GLOW ORBS */}

        <motion.div
          animate={{
            x: [0, 120, 0],
            y: [0, -80, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[-10%] top-[5%] h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-[140px]"
        />

        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[-10%] top-[20%] h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-[140px]"
        />

        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -60, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-10%] left-[30%] h-[350px] w-[350px] rounded-full bg-fuchsia-500/10 blur-[120px]"
        />

        {/* PARTICLES */}

        <div className="absolute inset-0 opacity-40">
          {[...Array(45)].map((_, i) => (
            <motion.span
              key={i}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 1, 0.2],
              }}
              transition={{
                duration: 3 + (i % 5),
                repeat: Infinity,
                delay: i * 0.2,
              }}
              className="absolute h-1 w-1 rounded-full bg-white"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      {/* ================================= */}
      {/* NAVBAR */}
      {/* ================================= */}

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <h1 className="text-lg font-semibold tracking-[0.35em]">
            AAKIF STUDIO
          </h1>

          <div className="flex items-center gap-3">

            <a
              href="https://github.com/aakifmakrani"
              target="_blank"
              className="rounded-full border border-white/10 px-5 py-2 text-sm transition hover:bg-white hover:text-black"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/aakif-makrani-6634a9230/"
              target="_blank"
              className="rounded-full border border-white/10 px-5 py-2 text-sm transition hover:bg-white hover:text-black"
            >
              LinkedIn
            </a>

          </div>

        </div>

      </nav>

      {/* ================================= */}
      {/* HERO SECTION */}
      {/* ================================= */}

      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-5 text-xs uppercase tracking-[0.5em] text-zinc-500 md:text-sm"
        >
          GRAPHIC DESIGNER • AI CREATOR • CREATIVE DEVELOPER
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-6xl text-5xl font-black leading-none md:text-8xl"
        >

          AAKIF <br />

          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            MAKRANI
          </span>

        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 max-w-3xl text-base leading-relaxed text-zinc-400 md:text-lg"
        >

          Building futuristic AI-powered products,
          cinematic interfaces, modern branding systems,
          and intelligent digital experiences through
          creativity and technology.

        </motion.p>

      </section>

      {/* ================================= */}
      {/* ABOUT SECTION */}
      {/* ================================= */}

      <section
        className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 md:grid-cols-2"
      >

        {/* PROFILE IMAGE */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <div className="absolute inset-0 rounded-[35px] bg-gradient-to-br from-purple-500/20 to-cyan-500/20 blur-3xl"></div>

          <Image
            src="/profile/aakif.png"
            alt="Aakif Makrani"
            width={700}
            height={900}
            className="relative rounded-[35px] border border-white/10 object-cover"
          />

        </motion.div>

        {/* ABOUT TEXT */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">
            ABOUT ME
          </p>

          <h2 className="text-4xl font-black leading-tight md:text-6xl">

            Freelancer Graphic Designer &
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}AI Creator
            </span>

          </h2>

          <p className="mt-8 text-base leading-relaxed text-zinc-400 md:text-lg">

            I’m Aakif Makrani — currently pursuing
            B.Tech in Computer Science Engineering
            with specialization in AI & ML.
            Currently in my 3rd year focused on
            building futuristic AI systems,
            digital products, and cinematic visual experiences.

          </p>

          <p className="mt-6 text-base leading-relaxed text-zinc-400 md:text-lg">

            Alongside technology, I also work as a
            freelance graphic designer creating
            branding systems, visual identities,
            UI concepts, and creative digital experiences.

          </p>

          <p className="mt-6 text-base leading-relaxed text-zinc-400 md:text-lg">

            Currently part of 4 clubs at IPS Academy:

            <br /><br />

            • Co-Leading ARVR Club  
            <br />
            • Co-Leading E-Cell IPSA  
            <br />
            • Graphic Designing Member at GDG  
            <br />
            • Creative Member at Creative Club

          </p>

        </motion.div>

      </section>

      {/* ================================= */}
      {/* PROJECTS */}
      {/* ================================= */}

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-20">

        <div className="mb-14">

          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">
            PROJECTS
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            Featured Work
          </h2>

        </div>

        <div className="grid gap-8 md:grid-cols-2">

          {/* RESUME ANALYZER */}

          <motion.div
            whileHover={{ y: -8 }}
            className="overflow-hidden rounded-[35px] border border-white/10 bg-white/5 backdrop-blur-xl"
          >

            <Image
              src="/projects/resume-analyzer-logo.png"
              alt="Resume Analyzer"
              width={1200}
              height={800}
              className="h-[320px] w-full object-cover"
            />

            <div className="p-8">

              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-cyan-400">
                AI PRODUCT
              </p>

              <h3 className="mb-4 text-3xl font-bold">
                Resume Analyzer
              </h3>

              <p className="mb-8 leading-relaxed text-zinc-400">

                AI-powered ATS resume analyzer
                built using Gemini AI and Streamlit
                for intelligent resume scoring,
                recruiter-level insights,
                and resume optimization workflows.

              </p>

              <div className="flex flex-wrap gap-4">

                <a
                  href="https://github.com/aakifmakrani/ai-resume-analyzer"
                  target="_blank"
                  className="rounded-full border border-white/20 px-6 py-3 transition hover:bg-white hover:text-black"
                >
                  GitHub
                </a>

                <a
                  href="https://ai-resume-analyzer-28vhqdsoqzemskntahgyh6.streamlit.app/"
                  target="_blank"
                  className="rounded-full bg-white px-6 py-3 font-medium text-black transition hover:scale-105"
                >
                  Live Demo
                </a>

              </div>

            </div>

          </motion.div>

          {/* DESIGN GENERATOR */}

          <motion.div
            whileHover={{ y: -8 }}
            className="overflow-hidden rounded-[35px] border border-white/10 bg-white/5 backdrop-blur-xl"
          >

            <Image
              src="/projects/design-generator-logo.png"
              alt="Design Generator"
              width={1200}
              height={800}
              className="h-[320px] w-full object-cover"
            />

            <div className="p-8">

              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-purple-400">
                CREATIVE AI
              </p>

              <h3 className="mb-4 text-3xl font-bold">
                Design Generator
              </h3>

              <p className="mb-8 leading-relaxed text-zinc-400">

                AI-powered creative platform
                focused on futuristic branding,
                logos, posters, visual systems,
                and digital identity generation.

              </p>

              <div className="flex flex-wrap gap-4">

                <a
                  href="https://github.com/aakifmakrani/design-generator"
                  target="_blank"
                  className="rounded-full border border-white/20 px-6 py-3 transition hover:bg-white hover:text-black"
                >
                  GitHub
                </a>

                <a
                  href="https://design-generator-one.vercel.app/"
                  target="_blank"
                  className="rounded-full bg-white px-6 py-3 font-medium text-black transition hover:scale-105"
                >
                  Live Demo
                </a>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* ================================= */}
      {/* LOGOS */}
      {/* ================================= */}

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-20">

        <div className="mb-14">

          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">
            LOGO DESIGNS
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            Logo Collection
          </h2>

        </div>

        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">

          {[
            "atha-cafe-logo.png",
            "aventis-innovations-logo.png",
            "elevion-capital-logo.png",
            "lumira-atelier-logo.png",
            "nexora-technologies-logo.png",
          ].map((logo, i) => (

            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl"
            >

              <Image
                src={`/logos/${logo}`}
                alt="Logo"
                width={400}
                height={400}
                className="h-[220px] w-full object-contain"
              />

            </motion.div>

          ))}

        </div>

      </section>

      {/* ================================= */}
      {/* BRANDKITS */}
      {/* ================================= */}

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-20">

        <div className="mb-14">

          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">
            BRAND KITS
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            Branding Showcase
          </h2>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {[
            "aakif-makrani-brandkit.png",
            "a-fit-zone-brandkit.png",
            "atha-brandkit.png",
            "raj-designers-brandkit.png",
            "the-design-dude-brandkit.png",
          ].map((brandkit, i) => (

            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] backdrop-blur-xl"
            >

              <Image
                src={`/brandkits/${brandkit}`}
                alt="Brandkit"
                width={1200}
                height={900}
                className="w-full object-cover"
              />

            </motion.div>

          ))}

        </div>

      </section>

      {/* ================================= */}
      {/* CONTACT */}
      {/* ================================= */}

      <section className="relative z-10 px-6 py-24 text-center">

        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">
          CONTACT
        </p>

        <h2 className="mb-8 text-4xl font-black md:text-6xl">
          Let’s Build Something Great
        </h2>

        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <a
            href="mailto:aakif20makrani@gmail.com"
            className="rounded-full bg-white px-8 py-4 font-medium text-black transition hover:scale-105"
          >
            Mail
          </a>

          <a
            href="https://github.com/aakifmakrani"
            target="_blank"
            className="rounded-full border border-white/20 px-8 py-4 transition hover:bg-white hover:text-black"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/aakif-makrani-6634a9230/"
            target="_blank"
            className="rounded-full border border-white/20 px-8 py-4 transition hover:bg-white hover:text-black"
          >
            LinkedIn
          </a>

        </div>

      </section>

      {/* ================================= */}
      {/* FOOTER */}
      {/* ================================= */}

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-500">

        © 2026 AAKIF STUDIO — Designed & Developed by Aakif Makrani

      </footer>

    </main>
  );
}