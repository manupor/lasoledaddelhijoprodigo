"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const themes = [
  {
    icon: "✦",
    title: "Restauración Interior",
    description:
      "El proceso sagrado de sanar lo que está roto. La mano del Padre que recoge los fragmentos del alma y los convierte en algo nuevo.",
  },
  {
    icon: "◈",
    title: "Soledad Espiritual",
    description:
      "Esa oscura noche del alma donde el silencio de Dios parece ensordecedor, y sin embargo, es precisamente allí donde comienza el encuentro.",
  },
  {
    icon: "◎",
    title: "Identidad",
    description:
      "La búsqueda del yo verdadero fuera de los roles, los logros y las expectativas ajenas. El nombre que el Padre le da a cada hijo.",
  },
  {
    icon: "✧",
    title: "Redención",
    description:
      "No como un concepto teológico abstracto, sino como una experiencia viva: el momento en que la gracia toca lo más profundo del fracaso.",
  },
  {
    icon: "⬡",
    title: "Familias Pródigas",
    description:
      "Cómo la disfunción familiar forma hijos pródigos. El ciclo de ausencia, herida y la posibilidad de un nuevo comienzo generacional.",
  },
  {
    icon: "◇",
    title: "Esperanza",
    description:
      "La luz que persiste incluso en el chiquero. La certeza de que el Padre sigue en el portal, mirando el camino por donde regresará su hijo.",
  },
];

export default function ThemesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="temas"
      ref={ref}
      className="relative section-py overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0c1118 0%, #111827 40%, #0c1118 100%)" }}
    >
      {/* Ambient light */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "800px",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(200,169,107,0.03) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="site-container">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, transparent, #C8A96B)" }} />
            <span className="font-inter text-xs tracking-widest" style={{ color: "#C8A96B", letterSpacing: "0.3em" }}>
              TEMAS PRINCIPALES
            </span>
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, #C8A96B, transparent)" }} />
          </div>
          <h2
            className="font-display mb-5"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 5vw, 60px)",
              fontWeight: 400,
              color: "#F5F1E8",
              lineHeight: 1.2,
            }}
          >
            Los caminos del alma
          </h2>
          <p
            className="font-inter max-w-2xl mx-auto"
            style={{ color: "#B8BCC5", fontSize: "15px", lineHeight: 1.8 }}
          >
            Cada capítulo es una antorcha que ilumina un aspecto diferente del viaje espiritual del hijo pródigo.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themes.map((theme, i) => (
            <motion.div
              key={i}
              className="group relative p-8 flex flex-col h-full"
              style={{
                border: "1px solid rgba(200,169,107,0.15)",
                background: "linear-gradient(135deg, rgba(200,169,107,0.03) 0%, rgba(17,24,39,0.4) 100%)",
                transition: "all 0.4s ease",
                cursor: "default",
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * i }}
              whileHover={{
                borderColor: "rgba(200,169,107,0.5)",
                backgroundColor: "rgba(200,169,107,0.05)",
                y: -4,
              }}
            >
              {/* Corner accent */}
              <div
                className="absolute top-0 left-0 w-8 h-8"
                style={{ borderTop: "1px solid rgba(200,169,107,0.4)", borderLeft: "1px solid rgba(200,169,107,0.4)" }}
              />
              <div
                className="absolute bottom-0 right-0 w-8 h-8"
                style={{ borderBottom: "1px solid rgba(200,169,107,0.4)", borderRight: "1px solid rgba(200,169,107,0.4)" }}
              />

              {/* Icon */}
              <div
                className="mb-4 text-2xl"
                style={{ color: "#C8A96B", fontFamily: "serif" }}
              >
                {theme.icon}
              </div>

              {/* Title */}
              <h3
                className="font-display mb-3"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "22px",
                  fontWeight: 500,
                  color: "#F5F1E8",
                  lineHeight: 1.3,
                }}
              >
                {theme.title}
              </h3>

              {/* Thin gold line */}
              <div
                className="mb-4"
                style={{ width: "30px", height: "1px", background: "#C8A96B" }}
              />

              {/* Description */}
              <p
                className="font-inter flex-1"
                style={{ color: "#B8BCC5", fontSize: "14px", lineHeight: 1.75 }}
              >
                {theme.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
}
