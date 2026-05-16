"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="el-libro"
      ref={ref}
      className="relative section-py overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0d1830 0%, #0f1e38 40%, #0d1830 100%)" }}
    >
      {/* Ambient orb */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "30%",
          right: "-200px",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(200,169,107,0.04) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 xl:gap-24 items-center">

          {/* Left — framed quote, vertically centered */}
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div
              className="w-full"
              style={{
                border: "1px solid rgba(200,169,107,0.3)",
                padding: "clamp(32px, 4vw, 56px) clamp(24px, 3vw, 44px)",
                position: "relative",
                background: "linear-gradient(135deg, rgba(200,169,107,0.03) 0%, transparent 60%)",
              }}
            >
              {/* Corner ornaments */}
              {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos, i) => (
                <div
                  key={i}
                  className={`absolute ${pos} w-5 h-5`}
                  style={{
                    borderTop: i < 2 ? "1px solid #C8A96B" : "none",
                    borderBottom: i >= 2 ? "1px solid #C8A96B" : "none",
                    borderLeft: i % 2 === 0 ? "1px solid #C8A96B" : "none",
                    borderRight: i % 2 === 1 ? "1px solid #C8A96B" : "none",
                    margin: "-1px",
                  }}
                />
              ))}
              <blockquote
                className="font-display"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(20px, 2.5vw, 32px)",
                  fontWeight: 300,
                  fontStyle: "italic",
                  lineHeight: 1.6,
                  color: "#C8A96B",
                  textAlign: "center",
                }}
              >
                &ldquo;Hay una soledad que el mundo no puede llenar, pero el Padre sí.&rdquo;
              </blockquote>
            </div>
          </motion.div>

          {/* Right — eyebrow label + title + text + buttons */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* Eyebrow inside this column */}
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: "32px", height: "1px", background: "#C8A96B", flexShrink: 0 }} />
              <span className="font-inter text-xs tracking-widest" style={{ color: "#C8A96B", letterSpacing: "0.25em" }}>
                ACERCA DE LA OBRA
              </span>
            </div>

            <h2
              className="font-display mb-6"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(30px, 3.5vw, 52px)",
                fontWeight: 400,
                lineHeight: 1.15,
                color: "#F5F1E8",
              }}
            >
              Un viaje al interior del alma
            </h2>

            <div style={{ width: "40px", height: "1px", background: "#C8A96B", marginBottom: "24px" }} />

            <div className="space-y-5">
              {[
                "Este libro nace de una reflexión profunda sobre la parábola del hijo pródigo, una de las narrativas más poderosas de la Escritura. No como un simple estudio bíblico, sino como un viaje personal hacia las profundidades del alma humana.",
                "A través de sus páginas, el autor explora la soledad espiritual que experimenta todo ser humano cuando se aleja del Padre: la búsqueda de identidad en lugares equivocados, el peso del fracaso, y la belleza transformadora del regreso.",
                "Una obra literaria que habla a la condición humana con honestidad, profundidad y una esperanza que trasciende toda circunstancia.",
              ].map((text, i) => (
                <motion.p
                  key={i}
                  className="font-inter"
                  style={{ color: "#B8BCC5", fontSize: "15px", lineHeight: 1.85 }}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.5 + i * 0.12 }}
                >
                  {text}
                </motion.p>
              ))}
            </div>

            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.85 }}
            >
              <a href="#descarga" className="btn-gold-filled">Obtener el Libro</a>
              <a href="#temas" className="btn-gold">Explorar Temas</a>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
