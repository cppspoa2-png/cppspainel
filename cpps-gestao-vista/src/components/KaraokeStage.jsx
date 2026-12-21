/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function KaraokeStage({ isAdmin, onExit }) {
  const [queue, setQueue] = useState([]);
  const [floating, setFloating] = useState([]);

  const mobileUrl = `${window.location.origin}${window.location.pathname}?karaoke=1`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=6&data=${encodeURIComponent(
    mobileUrl
  )}`;

  async function loadQueue() {
    if (!supabase) return;
    const { data, error } = await supabase
      .from("cpps_karaoke")
      .select("*")
      .in("status", ["playing", "pending"])
      .order("created_at", { ascending: true });
    if (!error && data) setQueue(data);
  }

  useEffect(() => {
    loadQueue();
    if (!supabase) return;

    const channel = supabase
      .channel("cpps_karaoke_room")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "cpps_karaoke" },
        () => loadQueue()
      )
      .on("broadcast", { event: "reaction" }, ({ payload }) => {
        if (!payload?.emoji) return;
        const id = payload.id || `${Date.now()}-${Math.random()}`;
        const left = 10 + Math.random() * 65;
        setFloating((prev) => [...prev.slice(-18), { id, emoji: payload.emoji, left }]);
        setTimeout(() => {
          setFloating((prev) => prev.filter((item) => item.id !== id));
        }, 3200);
      })
      .subscribe();

    const poll = setInterval(loadQueue, 8000);
    return () => {
      clearInterval(poll);
      supabase.removeChannel(channel);
    };
  }, []);

  const nowPlaying = queue.find((item) => item.status === "playing");
  const pending = queue.filter((item) => item.status === "pending");

  async function handleNext() {
    if (!supabase) return;
    if (nowPlaying) {
      await supabase
        .from("cpps_karaoke")
        .update({ status: "done" })
        .eq("id", nowPlaying.id);
    }
    if (pending.length > 0) {
      await supabase
        .from("cpps_karaoke")
        .update({ status: "playing" })
        .eq("id", pending[0].id);
    }
    loadQueue();
  }

  async function handleRemove(id) {
    if (!supabase) return;
    await supabase.from("cpps_karaoke").delete().eq("id", id);
    loadQueue();
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 90,
        background: "radial-gradient(circle at top left, #1e293b 0%, #090d16 70%)",
        color: "#f8fafc",
        display: "grid",
        gridTemplateColumns: "1fr 340px",
        gap: 16,
        padding: 16,
        boxSizing: "border-box",
        fontFamily: "system-ui, -apple-system, sans-serif",
        overflow: "hidden"
      }}
    >
      <style>{`
        @keyframes cppsFloatUp {
          0% { transform: translateY(0) scale(0.8); opacity: 0; }
          15% { opacity: 1; }
          100% { transform: translateY(-75vh) scale(1.25); opacity: 0; }
        }
      `}</style>

      <div
        style={{
          position: "relative",
          display: "grid",
          gridTemplateRows: "auto 1fr auto",
          gap: 12,
          minWidth: 0
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px 16px",
            borderRadius: 14,
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)"
          }}
        >
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#fbbf24", letterSpacing: 1 }}>
              CPPS · MODO KARAOKÊ
            </div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>
              {nowPlaying
                ? `${nowPlaying.song_title} — ${nowPlaying.singer_name}`
                : "Aguardando próxima música"}
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            {isAdmin && (
              <button
                type="button"
                onClick={handleNext}
                style={{
                  padding: "8px 14px",
                  borderRadius: 10,
                  border: "none",
                  background: "#f59e0b",
                  color: "#090d16",
                  fontWeight: 800,
                  cursor: "pointer"
                }}
              >
                {nowPlaying ? "Próxima música" : "Começar fila"}
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                border: "1px solid rgba(255, 255, 255, 0.2)",
                background: "transparent",
                color: "#e2e8f0",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              Voltar ao painel
            </button>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            borderRadius: 18,
            overflow: "hidden",
            background: "#020617",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            display: "grid",
            placeItems: "center"
          }}
        >
          {nowPlaying ? (
            <iframe
              key={nowPlaying.id}
              title={nowPlaying.song_title}
              src={`https://www.youtube.com/embed/${nowPlaying.youtube_id}?autoplay=1&rel=0`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              style={{ width: "100%", height: "100%", border: 0 }}
            />
          ) : (
            <div style={{ textAlign: "center", padding: 32, maxWidth: 460 }}>
              <div style={{ fontSize: 54, marginBottom: 10 }}>🎤</div>
              <h2 style={{ fontSize: 28, margin: "0 0 8px" }}>
                Escaneie o QR Code para cantar
              </h2>
              <p style={{ margin: 0, color: "#94a3b8", fontSize: 16 }}>
                Aponte a câmera do celular para o código à direita, escolha a
                música no YouTube e entre na fila.
              </p>
            </div>
          )}

          {floating.map((item) => (
            <div
              key={item.id}
              style={{
                position: "absolute",
                bottom: 16,
                left: `${item.left}%`,
                fontSize: 42,
                pointerEvents: "none",
                animation: "cppsFloatUp 3.2s ease-out forwards"
              }}
            >
              {item.emoji}
            </div>
          ))}
        </div>

        <div
          style={{
            fontSize: 13,
            color: "#94a3b8",
            display: "flex",
            justifyContent: "space-between",
            padding: "0 4px"
          }}
        >
          <span>
            A seguir:{" "}
            <strong style={{ color: "#f8fafc" }}>
              {pending[0]
                ? `${pending[0].song_title} (${pending[0].singer_name})`
                : "ninguém na fila ainda"}
            </strong>
          </span>
          <span>CPPS · Gestão à Vista</span>
        </div>
      </div>

      <aside
        style={{
          display: "grid",
          gridTemplateRows: "auto 1fr",
          gap: 14,
          minHeight: 0
        }}
      >
        <div
          style={{
            background: "#ffffff",
            color: "#0f172a",
            borderRadius: 18,
            padding: 16,
            textAlign: "center"
          }}
        >
          <img
            src={qrSrc}
            alt="QR Code para pedir música no karaokê"
            style={{ width: 176, height: 176, display: "block", margin: "0 auto 8px" }}
          />
          <div style={{ fontSize: 15, fontWeight: 800 }}>Pede tua música!</div>
          <div style={{ fontSize: 11, color: "#475569", wordBreak: "break-all" }}>
            {mobileUrl}
          </div>
        </div>

        <div
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: 18,
            padding: 14,
            display: "flex",
            flexDirection: "column",
            minHeight: 0
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 800, color: "#fbbf24", marginBottom: 10 }}>
            FILA DE ESPERA ({pending.length})
          </div>
          <div style={{ display: "grid", gap: 8, overflowY: "auto" }}>
            {pending.length === 0 ? (
              <div style={{ fontSize: 13, color: "#64748b" }}>
                Ninguém pediu ainda.
              </div>
            ) : (
              pending.map((item, index) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    padding: "10px 12px",
                    borderRadius: 12,
                    background: "rgba(255, 255, 255, 0.06)"
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis"
                      }}
                    >
                      {index + 1}. {item.song_title}
                    </div>
                    <div style={{ fontSize: 12, color: "#94a3b8" }}>
                      {item.singer_name}
                    </div>
                  </div>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      style={{
                        border: "none",
                        background: "rgba(239, 68, 68, 0.2)",
                        color: "#fca5a5",
                        borderRadius: 8,
                        padding: "4px 8px",
                        fontSize: 12,
                        cursor: "pointer"
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
