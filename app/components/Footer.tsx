"use client";
import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "#060c18", borderTop: "1px solid rgba(200,169,107,0.15)" }}
    >
      <div className="site-container py-20">
        {/* Main footer content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 mb-16">
          {/* Brand */}
          <div>
            <h3
              className="font-display mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "22px",
                fontWeight: 400,
                color: "#C8A96B",
              }}
            >
              La soledad del hijo pródigo
            </h3>
            <div style={{ width: "30px", height: "1px", background: "#C8A96B", marginBottom: "16px" }} />
            <p
              className="font-inter"
              style={{ color: "#B8BCC5", fontSize: "13px", lineHeight: 1.8 }}
            >
              Una obra que invita al alma a recordar quién es, de dónde viene, y hacia quién regresa.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="font-inter mb-4 text-xs tracking-widest"
              style={{ color: "#C8A96B", letterSpacing: "0.2em" }}
            >
              NAVEGACIÓN
            </h4>
            <div style={{ width: "30px", height: "1px", background: "rgba(200,169,107,0.4)", marginBottom: "16px" }} />
            <div className="space-y-3">
              {[
                { label: "El Libro", href: "#el-libro" },
                { label: "Temas Principales", href: "#temas" },
                { label: "Reflexión Espiritual", href: "#reflexion" },
                { label: "El Autor", href: "#el-autor" },
                { label: "Descargar", href: "#descarga" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block font-inter text-sm transition-colors duration-300"
                  style={{ color: "#B8BCC5" }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#C8A96B")}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#B8BCC5")}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact / Social */}
          <div>
            <h4
              className="font-inter mb-4 text-xs tracking-widest"
              style={{ color: "#C8A96B", letterSpacing: "0.2em" }}
            >
              CONTACTO
            </h4>
            <div style={{ width: "30px", height: "1px", background: "rgba(200,169,107,0.4)", marginBottom: "16px" }} />
            <p
              className="font-inter text-sm mb-6"
              style={{ color: "#B8BCC5", lineHeight: 1.8 }}
            >
              Para solicitar el libro, conferencias o consultas pastorales, contacta directamente al autor.
            </p>
            <a
              href="mailto:contacto@hijoprodigo.com"
              className="btn-gold text-xs"
              style={{ padding: "10px 20px", display: "inline-block" }}
            >
              Enviar Mensaje
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(200,169,107,0.1)",
            paddingTop: "24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            className="flex items-center gap-3"
            style={{ marginBottom: "8px" }}
          >
            <div style={{ width: "20px", height: "1px", background: "rgba(200,169,107,0.4)" }} />
            <span style={{ color: "#C8A96B", fontSize: "12px" }}>✦</span>
            <div style={{ width: "20px", height: "1px", background: "rgba(200,169,107,0.4)" }} />
          </div>
          <p
            className="font-inter text-center text-xs"
            style={{ color: "rgba(184,188,197,0.5)", letterSpacing: "0.1em" }}
          >
            © {year} Lic Manuel Portuguez B. — Todos los derechos reservados.
          </p>
          <p
            className="font-display text-center"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "12px",
              fontStyle: "italic",
              color: "rgba(200,169,107,0.3)",
            }}
          >
            &ldquo;Y estando aún lejos, su padre lo vio.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
