"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import DownloadModal from "./DownloadModal";

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section
      id="descarga"
      ref={ref}
      className="relative section-py overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0B1220 0%, #060c18 50%, #0B1220 100%)",
      }}
    >
      {/* Central volumetric light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(200,169,107,0.07) 0%, transparent 65%)",
        }}
      />

      {/* Light rays */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{
            top: 0,
            left: `${30 + i * 8}%`,
            width: "2px",
            height: "50%",
            background: `linear-gradient(180deg, rgba(200,169,107,${0.05 - i * 0.005}) 0%, transparent 100%)`,
            transform: `rotate(${-20 + i * 8}deg)`,
            transformOrigin: "top center",
            filter: "blur(3px)",
            animation: `lightRay ${5 + i * 0.8}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
          }}
        />
      ))}

      <div className="site-container">
      <div className="max-w-2xl mx-auto flex flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.div
          className="flex flex-col items-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4">
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, transparent, #C8A96B)" }} />
            <span className="font-inter text-xs tracking-widest" style={{ color: "#C8A96B", letterSpacing: "0.3em" }}>
              DESCARGA GRATUITA
            </span>
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, #C8A96B, transparent)" }} />
          </div>
          <span style={{ color: "#C8A96B", fontSize: "16px" }}>✦</span>
        </motion.div>

        <motion.h2
          className="font-display mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(36px, 6vw, 72px)",
            fontWeight: 400,
            color: "#F5F1E8",
            lineHeight: 1.15,
            textAlign: "center",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Tu regreso comienza
          <br />
          <em style={{ color: "#C8A96B" }}>con una sola página</em>
        </motion.h2>

        <motion.p
          className="font-inter mb-12 max-w-2xl mx-auto"
          style={{ color: "#B8BCC5", fontSize: "16px", lineHeight: 1.8, textAlign: "center" }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Descarga o accede a la obra completa. Un libro que no solo se lee, sino que se vive.
          Que no solo informa, sino que transforma.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-5 justify-center items-center w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button
            onClick={() => setModalOpen(true)}
            className="btn-gold-filled text-center animate-pulse-gold"
            style={{ fontSize: "13px", padding: "18px 48px", cursor: "pointer" }}
          >
            ✦ Descargar Libro Gratis
          </button>
          <a
            href="#"
            className="btn-gold text-center"
            style={{ fontSize: "13px", padding: "18px 48px" }}
          >
            Leer Introducción
          </a>
        </motion.div>

        {/* Trust signal */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {["Descarga gratuita", "Sin registro", "PDF & ePub"].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <div style={{ width: "4px", height: "4px", background: "#C8A96B", borderRadius: "50%" }} />
              <span className="font-inter text-xs" style={{ color: "#B8BCC5", letterSpacing: "0.1em" }}>{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
      </div>
      <DownloadModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
