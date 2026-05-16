"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function AuthorSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="el-autor"
      ref={ref}
      className="relative section-py overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0d1830 0%, #0f1e38 40%, #0d1830 100%)" }}
    >
      {/* Left ambient */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "20%",
          left: "-100px",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(200,169,107,0.04) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 xl:gap-24 items-center">
          {/* Author portrait placeholder */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[300px]">
              {/* Portrait frame */}
              <div
                style={{
                  width: "100%",
                  aspectRatio: "7/9",
                  border: "1px solid rgba(200,169,107,0.4)",
                  padding: "8px",
                  background: "rgba(11,18,32,0.6)",
                  boxShadow: "0 0 60px rgba(200,169,107,0.1), 0 40px 80px rgba(0,0,0,0.5)",
                }}
              >
                {/* Silhouette / placeholder art */}
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    background: "linear-gradient(180deg, #1a2440 0%, #0d1628 60%, #0B1220 100%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Light ray from top */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "60px",
                      height: "200px",
                      background: "linear-gradient(180deg, rgba(200,169,107,0.15) 0%, transparent 100%)",
                      filter: "blur(10px)",
                    }}
                  />
                  {/* Initials */}
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      border: "1px solid rgba(200,169,107,0.5)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "16px",
                      background: "rgba(200,169,107,0.05)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "28px",
                        color: "#C8A96B",
                        fontWeight: 300,
                      }}
                    >
                      MP
                    </span>
                  </div>
                  <div
                    style={{
                      width: "40px",
                      height: "1px",
                      background: "rgba(200,169,107,0.4)",
                      marginBottom: "12px",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "10px",
                      color: "rgba(200,169,107,0.6)",
                      letterSpacing: "0.3em",
                    }}
                  >
                    AUTOR
                  </span>
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -right-4"
                style={{
                  padding: "12px 20px",
                  background: "linear-gradient(135deg, #C8A96B, #A8894B)",
                  color: "#0B1220",
                }}
              >
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", fontWeight: 600, letterSpacing: "0.2em" }}>
                  LIC. EN TEOLOGÍA
                </span>
              </div>
            </div>
          </motion.div>

          {/* Author info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <div style={{ width: "32px", height: "1px", background: "#C8A96B", flexShrink: 0 }} />
              <span className="font-inter text-xs tracking-widest" style={{ color: "#C8A96B", letterSpacing: "0.25em" }}>
                SOBRE EL AUTOR
              </span>
            </div>
            <h2
              className="font-display mb-2"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 400,
                color: "#F5F1E8",
                lineHeight: 1.2,
              }}
            >
              Lic Manuel Portuguez B.
            </h2>

            <div style={{ width: "50px", height: "1px", background: "#C8A96B", marginBottom: "24px" }} />

            <div className="space-y-5">
              {[
                "Licenciado en Teología con una vasta experiencia en consejería pastoral y acompañamiento espiritual. Su ministerio se ha centrado en restaurar lo que el pecado y el tiempo han quebrado en las familias y en el alma humana.",
                "A través de décadas de servicio, ha acompañado a cientos de personas en su camino de regreso al Padre: hijos pródigos que necesitaban recordar su identidad, y padres que aprendieron a esperar en el portal.",
                "\"La soledad del hijo pródigo\" es su primera obra literaria, nacida de años de observación pastoral y su propia búsqueda espiritual.",
              ].map((text, i) => (
                <p
                  key={i}
                  className="font-inter leading-relaxed"
                  style={{ color: "#B8BCC5", fontSize: "15px", lineHeight: 1.8 }}
                >
                  {text}
                </p>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8">
              {[
                { num: "20+", label: "Años de Ministerio" },
                { num: "500+", label: "Vidas Restauradas" },
                { num: "1", label: "Obra Literaria" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "32px",
                      fontWeight: 400,
                      color: "#C8A96B",
                    }}
                  >
                    {stat.num}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "10px",
                      color: "#B8BCC5",
                      letterSpacing: "0.1em",
                      marginTop: "4px",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
