"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function DownloadModal({ isOpen, onClose }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });

      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleClose = () => {
    setName("");
    setEmail("");
    setStatus("idle");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50"
            style={{ background: "rgba(5,10,20,0.85)", backdropFilter: "blur(8px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-md"
              style={{
                background: "linear-gradient(135deg, #0d1830 0%, #0f1e38 100%)",
                border: "1px solid rgba(200,169,107,0.3)",
                boxShadow: "0 40px 120px rgba(0,0,0,0.7), 0 0 60px rgba(200,169,107,0.06)",
              }}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top gold accent */}
              <div style={{ height: "2px", background: "linear-gradient(90deg, transparent, #C8A96B, transparent)" }} />

              <div className="p-8 sm:p-10">
                {/* Close button */}
                <button
                  onClick={handleClose}
                  className="absolute top-5 right-5"
                  style={{ color: "rgba(200,169,107,0.4)", background: "none", border: "none", cursor: "pointer", fontSize: "20px", lineHeight: 1 }}
                  aria-label="Cerrar"
                >
                  ✕
                </button>

                {status === "success" ? (
                  /* Success state */
                  <motion.div
                    className="text-center py-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div style={{ fontSize: "40px", marginBottom: "16px" }}>✦</div>
                    <h3
                      className="font-display mb-3"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 400, color: "#C8A96B" }}
                    >
                      ¡Gracias, {name}!
                    </h3>
                    <p className="font-inter" style={{ color: "#B8BCC5", fontSize: "15px", lineHeight: 1.7 }}>
                      Hemos recibido tu solicitud. Pronto recibirás el libro en tu correo.
                    </p>
                    <div style={{ width: "60px", height: "1px", background: "linear-gradient(90deg, transparent, #C8A96B, transparent)", margin: "24px auto" }} />
                    <button
                      onClick={handleClose}
                      className="btn-gold"
                      style={{ fontSize: "12px", padding: "14px 36px" }}
                    >
                      Cerrar
                    </button>
                  </motion.div>
                ) : (
                  <>
                    {/* Header */}
                    <div className="text-center mb-8">
                      <div className="flex items-center justify-center gap-3 mb-4">
                        <div style={{ width: "30px", height: "1px", background: "rgba(200,169,107,0.4)" }} />
                        <span className="font-inter" style={{ color: "#C8A96B", fontSize: "10px", letterSpacing: "0.3em" }}>
                          DESCARGA GRATUITA
                        </span>
                        <div style={{ width: "30px", height: "1px", background: "rgba(200,169,107,0.4)" }} />
                      </div>
                      <h3
                        className="font-display"
                        style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(24px, 4vw, 32px)", fontWeight: 400, color: "#F5F1E8", lineHeight: 1.2 }}
                      >
                        Recibe el libro
                        <br />
                        <em style={{ color: "#C8A96B" }}>en tu correo</em>
                      </h3>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <label
                          className="font-inter"
                          style={{ color: "rgba(200,169,107,0.7)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase" }}
                        >
                          Nombre
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Tu nombre completo"
                          className="font-inter"
                          style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(200,169,107,0.25)",
                            padding: "14px 16px",
                            color: "#F5F1E8",
                            fontSize: "14px",
                            outline: "none",
                            width: "100%",
                            transition: "border-color 0.2s",
                          }}
                          onFocus={(e) => (e.target.style.borderColor = "rgba(200,169,107,0.6)")}
                          onBlur={(e) => (e.target.style.borderColor = "rgba(200,169,107,0.25)")}
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label
                          className="font-inter"
                          style={{ color: "rgba(200,169,107,0.7)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase" }}
                        >
                          Correo Electrónico
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="tu@correo.com"
                          className="font-inter"
                          style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(200,169,107,0.25)",
                            padding: "14px 16px",
                            color: "#F5F1E8",
                            fontSize: "14px",
                            outline: "none",
                            width: "100%",
                            transition: "border-color 0.2s",
                          }}
                          onFocus={(e) => (e.target.style.borderColor = "rgba(200,169,107,0.6)")}
                          onBlur={(e) => (e.target.style.borderColor = "rgba(200,169,107,0.25)")}
                        />
                      </div>

                      {status === "error" && (
                        <p className="font-inter text-center" style={{ color: "#e57373", fontSize: "13px" }}>
                          Hubo un error. Por favor intenta de nuevo.
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="btn-gold-filled animate-pulse-gold mt-2"
                        style={{ fontSize: "13px", padding: "18px", opacity: status === "loading" ? 0.7 : 1, cursor: status === "loading" ? "not-allowed" : "pointer" }}
                      >
                        {status === "loading" ? "Enviando..." : "✦ Descargar Libro Gratis"}
                      </button>

                      <p className="font-inter text-center" style={{ color: "rgba(184,188,197,0.4)", fontSize: "11px", marginTop: "4px" }}>
                        Sin spam · Solo el libro
                      </p>
                    </form>
                  </>
                )}
              </div>

              {/* Bottom gold accent */}
              <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(200,169,107,0.2), transparent)" }} />
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
