"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const reflections = [
  {
    num: "01",
    title: "¿Dónde estás?",
    text: "La primera pregunta de Dios en la Escritura no es de búsqueda, sino de invitación. El Padre conoce dónde está el hijo pródigo. Lo que desea es que el hijo lo reconozca también.",
  },
  {
    num: "02",
    title: "El peso del silencio",
    text: "Hay un silencio que pesa más que las palabras. Es el silencio de quien ha olvidado que es amado. Este libro es una respuesta a ese silencio.",
  },
  {
    num: "03",
    title: "La túnica nueva",
    text: "El padre no esperó a que el hijo terminara su discurso de arrepentimiento. Corrió hacia él. La restauración siempre precede al merecimiento.",
  },
];

export default function ReflectionSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="mensaje"
      ref={ref}
      className="relative section-py overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0c1118 0%, #111827 40%, #0c1118 100%)",
      }}
    >
      {/* Cinematic light from center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 0%, rgba(200,169,107,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="site-container"><div className="max-w-3xl mx-auto">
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
              REFLEXIÓN ESPIRITUAL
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
            Palabras que sanan
          </h2>
          <p
            className="font-inter max-w-xl mx-auto"
            style={{ color: "#B8BCC5", fontSize: "15px", lineHeight: 1.8 }}
          >
            Fragmentos de reflexión que invitan al lector a detenerse, respirar, y escuchar la voz que siempre ha estado llamando.
          </p>
        </motion.div>

        {/* Reflection items */}
        <div className="space-y-14">
          {reflections.map((item, i) => (
            <motion.div
              key={i}
              className="flex flex-col md:flex-row gap-8 items-start"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 * i }}
            >
              {/* Number */}
              <div className="flex-shrink-0">
                <span
                  className="font-display"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "64px",
                    fontWeight: 300,
                    color: "rgba(200,169,107,0.2)",
                    lineHeight: 1,
                  }}
                >
                  {item.num}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 pt-2">
                {/* Gold separator */}
                <div style={{ width: "30px", height: "1px", background: "#C8A96B", marginBottom: "16px" }} />

                <h3
                  className="font-display mb-4"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(22px, 2.5vw, 32px)",
                    fontWeight: 400,
                    color: "#F5F1E8",
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  className="font-inter"
                  style={{ color: "#B8BCC5", fontSize: "15px", lineHeight: 1.85 }}
                >
                  {item.text}
                </p>
              </div>

              {/* Right border accent */}
              {i < reflections.length - 1 && (
                <div
                  className="hidden md:block"
                  style={{
                    width: "1px",
                    height: "80px",
                    background: "linear-gradient(180deg, transparent, rgba(200,169,107,0.2), transparent)",
                    alignSelf: "center",
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Central quote */}
        <motion.div
          className="mt-24 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div
            style={{
              border: "1px solid rgba(200,169,107,0.2)",
              padding: "48px",
              background: "linear-gradient(135deg, rgba(200,169,107,0.03) 0%, transparent 100%)",
              position: "relative",
            }}
          >
            <div
              className="font-display absolute"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "120px",
                color: "rgba(200,169,107,0.05)",
                top: "-20px",
                left: "24px",
                lineHeight: 1,
              }}
            >
              &ldquo;
            </div>
            <p
              className="font-display"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(20px, 2.5vw, 30px)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "#C8A96B",
                lineHeight: 1.6,
              }}
            >
              Y cuando aún estaba lejos, lo vio su padre, y fue movido a misericordia, y corrió, y se echó sobre su cuello, y le besó.
            </p>
            <p
              className="font-inter mt-6 text-sm tracking-widest"
              style={{ color: "rgba(200,169,107,0.5)", letterSpacing: "0.2em" }}
            >
              — LUCAS 15:20
            </p>
          </div>
        </motion.div>
      </div></div>
    </section>
  );
}
