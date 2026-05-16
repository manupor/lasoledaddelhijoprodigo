"use client";
import { motion } from "framer-motion";

export default function BookCover() {
  return (
    <motion.div
      className="animate-float"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: "easeOut", delay: 0.6 }}
    >
      {/* Book frame with gold border */}
      <div
        className="relative mx-auto w-full"
        style={{
          maxWidth: "340px",
          border: "1px solid rgba(200,169,107,0.6)",
          padding: "10px",
          background: "rgba(11,18,32,0.4)",
          boxShadow:
            "0 0 60px rgba(200,169,107,0.15), 0 40px 80px rgba(0,0,0,0.6)",
        }}
      >
        {/* Outer gold frame ornament top */}
        <div className="flex items-center justify-center mb-2">
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(200,169,107,0.5))" }} />
          <span className="mx-2 text-xs" style={{ color: "#C8A96B" }}>✦</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(200,169,107,0.5), transparent)" }} />
        </div>

        {/* Artwork area — dark cave with light rays */}
        <div
          className="relative overflow-hidden"
          style={{
            aspectRatio: "4/5",
            background: "linear-gradient(180deg, #1a1208 0%, #0a0a0a 60%, #0d0a04 100%)",
            border: "1px solid rgba(200,169,107,0.3)",
          }}
        >
          {/* Volumetric light rays from top */}
          <div className="absolute inset-0" style={{ overflow: "hidden" }}>
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute"
                style={{
                  top: 0,
                  left: `${30 + i * 6}%`,
                  width: `${3 + i % 3}px`,
                  height: "65%",
                  background: `linear-gradient(180deg, rgba(255,255,220,${0.12 - i * 0.008}) 0%, transparent 100%)`,
                  transform: `rotate(${-15 + i * 4}deg)`,
                  transformOrigin: "top center",
                  animation: `lightRay ${4 + i * 0.5}s ease-in-out infinite`,
                  animationDelay: `${i * 0.3}s`,
                }}
              />
            ))}
          </div>

          {/* Cloud at top */}
          <div
            className="absolute"
            style={{
              top: "8%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "100px",
              height: "50px",
              background: "radial-gradient(ellipse, rgba(240,240,255,0.9) 0%, rgba(200,210,240,0.6) 40%, transparent 70%)",
              borderRadius: "50%",
              filter: "blur(3px)",
            }}
          />
          <div
            className="absolute"
            style={{
              top: "5%",
              left: "44%",
              transform: "translateX(-50%)",
              width: "70px",
              height: "35px",
              background: "radial-gradient(ellipse, rgba(255,255,255,0.8) 0%, rgba(220,230,255,0.4) 60%, transparent 100%)",
              borderRadius: "50%",
              filter: "blur(2px)",
            }}
          />

          {/* Ring (golden) */}
          <div
            className="absolute"
            style={{
              bottom: "20%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "100px",
              height: "100px",
              border: "12px solid #C8A96B",
              borderRadius: "50%",
              boxShadow: "0 0 20px rgba(200,169,107,0.4), inset 0 0 10px rgba(200,169,107,0.2)",
            }}
          />

          {/* Blue robe draped on ring */}
          <div
            className="absolute"
            style={{
              bottom: "14%",
              left: "32%",
              width: "70px",
              height: "110px",
              background: "linear-gradient(160deg, #1a3a6e 0%, #2a5aaa 30%, #1a3a6e 60%, #0d2044 100%)",
              borderRadius: "4px 4px 8px 20px",
              transform: "rotate(-5deg)",
              boxShadow: "inset -4px 0 8px rgba(0,0,0,0.4), 4px 0 12px rgba(0,0,0,0.3)",
            }}
          />

          {/* Rocks at bottom */}
          <div
            className="absolute"
            style={{
              bottom: "8%",
              left: "10%",
              width: "60px",
              height: "30px",
              background: "radial-gradient(ellipse, #3a2a1a 0%, #1a0f0a 100%)",
              borderRadius: "40%",
            }}
          />
          <div
            className="absolute"
            style={{
              bottom: "6%",
              right: "12%",
              width: "45px",
              height: "22px",
              background: "radial-gradient(ellipse, #2a1a0f 0%, #150d07 100%)",
              borderRadius: "40%",
            }}
          />

          {/* Light on ground */}
          <div
            className="absolute"
            style={{
              bottom: 0,
              left: "30%",
              width: "40%",
              height: "40px",
              background: "radial-gradient(ellipse, rgba(255,240,180,0.15) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* Ornament bottom */}
        <div className="flex items-center justify-center mt-2">
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(200,169,107,0.5))" }} />
          <span className="mx-2 text-xs" style={{ color: "#C8A96B" }}>✦</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(200,169,107,0.5), transparent)" }} />
        </div>
      </div>
    </motion.div>
  );
}
