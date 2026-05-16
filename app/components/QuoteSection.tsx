"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const quotes = [
  {
    text: "La soledad del alma comienza cuando dejamos de escuchar la voz del Padre.",
    reference: "Cap. I — El Alejamiento",
  },
  {
    text: "No hay chiquero tan oscuro que la gracia del Padre no pueda iluminar.",
    reference: "Cap. IV — El Punto de Quiebre",
  },
  {
    text: "El hijo pródigo no regresó cuando lo merecia. Regresó cuando recordó quién era su padre.",
    reference: "Cap. VII — El Regreso",
  },
];

export default function QuoteSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  return (
    <section
      id="reflexion"
      ref={ref}
      className="relative section-py overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #05080f 0%, #070d1a 50%, #05080f 100%)",
      }}
    >
      {/* Background cross-light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 100% 60% at 50% 50%, rgba(200,169,107,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Subtle horizontal light rays */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: 0,
          right: 0,
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(200,169,107,0.08), transparent)",
          transform: "translateY(-50%)",
        }}
      />

      <div className="site-container"><div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4">
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, transparent, #C8A96B)" }} />
            <span className="font-inter text-xs tracking-widest" style={{ color: "#C8A96B", letterSpacing: "0.3em" }}>
              FRAGMENTOS DE LA OBRA
            </span>
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, #C8A96B, transparent)" }} />
          </div>
        </motion.div>

        {/* Quote display */}
        <motion.div
          className="relative text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {/* Large opening quote mark */}
          <div
            className="font-display absolute"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "200px",
              lineHeight: 1,
              color: "rgba(200,169,107,0.06)",
              top: "-60px",
              left: "0",
              userSelect: "none",
            }}
          >
            &ldquo;
          </div>

          <motion.blockquote
            key={active}
            className="font-display relative z-10"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(22px, 3.5vw, 42px)",
              fontWeight: 300,
              fontStyle: "italic",
              lineHeight: 1.5,
              color: "#F5F1E8",
              letterSpacing: "0.01em",
              margin: 0,
              textAlign: "center",
            }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            &ldquo;{quotes[active].text}&rdquo;
          </motion.blockquote>

          <motion.div
            key={`ref-${active}`}
            className="mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="gold-divider mb-4" />
            <p
              className="font-inter text-sm tracking-widest"
              style={{ color: "#C8A96B", letterSpacing: "0.2em" }}
            >
              — {quotes[active].reference}
            </p>
          </motion.div>
        </motion.div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-4 mt-16">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="transition-all duration-300"
              style={{
                width: i === active ? "32px" : "8px",
                height: "2px",
                background: i === active ? "#C8A96B" : "rgba(200,169,107,0.3)",
                border: "none",
                cursor: "pointer",
                borderRadius: "1px",
              }}
              aria-label={`Cita ${i + 1}`}
            />
          ))}
        </div>
      </div></div>
    </section>
  );
}
