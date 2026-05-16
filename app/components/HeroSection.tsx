"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import ParticleField from "./ParticleField";
import DownloadModal from "./DownloadModal";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050a14 0%, #0B1220 40%, #111827 100%)" }}
    >
      {/* Animated background gradient orbs */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(200,169,107,0.06) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 20% 80%, rgba(17,24,39,0.8) 0%, transparent 60%)",
        }}
      />

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 120% 120% at 50% 50%, transparent 40%, rgba(5,10,20,0.7) 100%)",
        }}
      />

      {/* Particles */}
      <ParticleField />

      {/* Cinematic light from top center */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "400px",
          height: "500px",
          background:
            "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(200,169,107,0.08) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Main hero content */}
      <motion.div
        className="site-container relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 xl:gap-20 pt-40 pb-24"
        style={{ y, opacity }}
      >
        {/* Left — Text */}
        <div className="flex-1 min-w-0 text-center lg:text-left">
          {/* Eyebrow */}
          <motion.div
            className="flex items-center gap-3 justify-center lg:justify-start mb-10"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div style={{ width: "40px", height: "1px", background: "#C8A96B" }} />
            <span className="font-inter text-xs tracking-widest" style={{ color: "#C8A96B", letterSpacing: "0.25em" }}>
              OBRA LITERARIA ESPIRITUAL
            </span>
            <div style={{ width: "40px", height: "1px", background: "#C8A96B" }} />
          </motion.div>

          {/* Title */}
          <motion.h1
            className="font-display mb-8"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(48px, 6vw, 84px)",
              fontWeight: 300,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
              color: "#F5F1E8",
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          >
            La soledad del{" "}
            <em style={{ color: "#C8A96B", fontStyle: "italic" }}>hijo pródigo</em>
          </motion.h1>

          {/* Divider */}
          <motion.div
            className="gold-divider mb-10 lg:mx-0"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          />

          {/* Subtitle */}
          <motion.p
            className="font-display mb-10"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(18px, 2.5vw, 26px)",
              fontWeight: 300,
              fontStyle: "italic",
              lineHeight: 1.6,
              color: "#B8BCC5",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            Un viaje hacia la restauración del alma y el regreso al Padre.
          </motion.p>

          {/* Author */}
          <motion.p
            className="font-inter mb-14 text-sm tracking-widest"
            style={{ color: "#C8A96B", letterSpacing: "0.2em" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
          >
            LIC MANUEL PORTUGUEZ B.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.3 }}
          >
            <button onClick={() => setModalOpen(true)} className="btn-gold-filled text-center" style={{ cursor: "pointer" }}>
              Descargar Libro
            </button>
            <a href="#introduccion" className="btn-gold text-center">
              Leer Introducción
            </a>
            <a href="#mensaje" className="btn-gold text-center">
              Ver Mensaje
            </a>
          </motion.div>
        </div>

        {/* Right — Book Cover */}
        <motion.div
          className="flex-shrink-0 mx-auto lg:mx-0 flex flex-col items-center"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          {/* Book cover with gold frame glow */}
          <div
            className="relative"
            style={{
              width: "clamp(220px, 28vw, 320px)",
              boxShadow: "0 0 60px rgba(200,169,107,0.15), 0 30px 80px rgba(0,0,0,0.6)",
              border: "1px solid rgba(200,169,107,0.35)",
            }}
          >
            <Image
              src="/portada.png"
              alt="La soledad del hijo pródigo — portada"
              width={1024}
              height={1536}
              priority
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            {/* Inner frame overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ boxShadow: "inset 0 0 30px rgba(0,0,0,0.4)" }}
            />
          </div>

          {/* Giselle Mora attribution */}
          <motion.div
            className="mt-5 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
          >
            <div className="flex items-center justify-center gap-3 mb-2">
              <div style={{ width: "24px", height: "1px", background: "rgba(200,169,107,0.4)" }} />
              <span style={{ color: "rgba(200,169,107,0.5)", fontSize: "9px" }}>✦</span>
              <div style={{ width: "24px", height: "1px", background: "rgba(200,169,107,0.4)" }} />
            </div>
            <p
              className="font-inter"
              style={{ color: "rgba(200,169,107,0.6)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase" }}
            >
              Obra pictórica
            </p>
            <p
              className="font-display mt-1"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "14px",
                fontStyle: "italic",
                fontWeight: 400,
                color: "#C8A96B",
                letterSpacing: "0.05em",
              }}
            >
              Giselle Mora
            </p>
            <p
              className="font-inter"
              style={{ color: "rgba(184,188,197,0.5)", fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: "2px" }}
            >
              Pintora · Esposa del Autor
            </p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2"
        style={{ transform: "translateX(-50%)", zIndex: 10 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-inter text-xs tracking-widest" style={{ color: "#C8A96B44", letterSpacing: "0.3em" }}>
            DESCUBRIR
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            style={{ width: "1px", height: "40px", background: "linear-gradient(180deg, #C8A96B, transparent)" }}
          />
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ height: "120px", background: "linear-gradient(0deg, #0B1220 0%, transparent 100%)" }}
      />
      <DownloadModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
