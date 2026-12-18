/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import { useEffect, useRef, useState } from "react";

const POS_KEY = "cpps_music_pos_v1";

export default function MusicPlayer({ music }) {
  const [expanded, setExpanded] = useState(false);
  const [pos, setPos] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(POS_KEY));
      if (saved && typeof saved.x === "number" && typeof saved.y === "number") {
        return saved;
      }
    } catch {}
    return { x: 32, y: window.innerHeight - 130 };
  });

  const dragRef = useRef({
    dragging: false,
    moved: false,
    offsetX: 0,
    offsetY: 0
  });
  const widgetRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(POS_KEY, JSON.stringify(pos));
  }, [pos]);

  useEffect(() => {
    const onPointerMove = (e) => {
      if (!dragRef.current.dragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      dragRef.current.moved = true;

      const el = widgetRef.current;
      const maxX = window.innerWidth - (el ? el.offsetWidth : 240);
      const maxY = window.innerHeight - (el ? el.offsetHeight : 60);

      const nextX = Math.max(8, Math.min(maxX - 8, clientX - dragRef.current.offsetX));
      const nextY = Math.max(8, Math.min(maxY - 8, clientY - dragRef.current.offsetY));

      setPos({ x: nextX, y: nextY });
    };

    const onPointerUp = () => {
      dragRef.current.dragging = false;
    };

    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("mouseup", onPointerUp);
    window.addEventListener("touchmove", onPointerMove, { passive: true });
    window.addEventListener("touchend", onPointerUp);
    return () => {
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("mouseup", onPointerUp);
      window.removeEventListener("touchmove", onPointerMove);
      window.removeEventListener("touchend", onPointerUp);
    };
  }, []);

  if (!music?.enabled) return null;

  const startDrag = (e) => {
    if (e.target.closest(".music-toggle")) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    dragRef.current = {
      dragging: true,
      moved: false,
      offsetX: clientX - pos.x,
      offsetY: clientY - pos.y
    };
  };

  return (
    <div
      ref={widgetRef}
      className={`music-widget ${expanded ? "expanded" : ""}`}
      style={{ left: `${pos.x}px`, top: `${pos.y}px`, bottom: "auto" }}
    >
      <div
        className="music-bar"
        onMouseDown={startDrag}
        onTouchStart={startDrag}
        title="Arraste para mover o player"
      >
        <span className="music-dot" />
        <div className="music-info">
          <strong>{music.title || "Rádio CPPS"}</strong>
          <small>{music.subtitle || "Arraste para mover"}</small>
        </div>
        <button
          className="music-toggle"
          type="button"
          onClick={() => setExpanded((v) => !v)}
          title={expanded ? "Minimizar player" : "Abrir player"}
        >
          {expanded ? "−" : "♪"}
        </button>
      </div>

      {expanded && (
        <div className="music-embed">
          {music.embedUrl ? (
            <iframe
              src={music.embedUrl}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Player de Música CPPS"
            />
          ) : (
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", padding: "0.75rem" }}>
              Adicione um link de embed do Spotify ou YouTube no Modo Gestão (tecla E).
            </p>
          )}
        </div>
      )}
    </div>
  );
}
