"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface SectionDividerProps {
  label?: string;
}

export default function SectionDivider({ label }: SectionDividerProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div
      ref={ref}
      className="relative flex flex-col items-center justify-center"
      style={{
        height: "120px",
        background: "linear-gradient(180deg, var(--from, #0B1220) 0%, var(--mid, #080f1c) 50%, var(--to, #0B1220) 100%)",
        overflow: "hidden",
      }}
    >
      {/* Horizontal gold line — left */}
      <motion.div
        className="absolute"
        style={{
          top: "50%",
          left: 0,
          right: 0,
          height: "1px",
          background: "linear-gradient(90deg, transparent 0%, rgba(200,169,107,0.25) 30%, rgba(200,169,107,0.6) 50%, rgba(200,169,107,0.25) 70%, transparent 100%)",
          transform: "translateY(-50%)",
        }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      {/* Center ornament */}
      <motion.div
        className="relative flex flex-col items-center gap-2"
        style={{ zIndex: 2 }}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {/* Diamond shape */}
        <div
          style={{
            width: "10px",
            height: "10px",
            background: "#C8A96B",
            transform: "rotate(45deg)",
            boxShadow: "0 0 12px rgba(200,169,107,0.6)",
          }}
        />

        {/* Optional label */}
        {label && (
          <span
            className="font-inter"
            style={{
              fontSize: "9px",
              letterSpacing: "0.4em",
              color: "rgba(200,169,107,0.5)",
              textTransform: "uppercase",
              marginTop: "4px",
            }}
          >
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
