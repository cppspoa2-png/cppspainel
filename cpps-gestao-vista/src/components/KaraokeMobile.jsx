/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import React, { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabase";
import { extractYouTubeId } from "../utils/youtube";

const REACTIONS = ["👏", "🔥", "😂", "🎤", "❤️", "✨"];

export default function KaraokeMobile() {
  const [singerName, setSingerName] = useState(
    () => localStorage.getItem("cpps_karaoke_name") || ""
  );
  const [songTitle, setSongTitle] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [queue, setQueue] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const channelRef = useRef(null);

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
      .subscribe();

    channelRef.current = channel;
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setFeedback(null);

    const name = singerName.trim();
    const title = songTitle.trim();
    const youtubeId = extractYouTubeId(youtubeUrl);

    if (!name) {
      setFeedback({ type: "error", text: "Coloca teu nome para entrar na fila." });
      return;
    }
    if (!title) {
      setFeedback({ type: "error", text: "Escreve o nome da música." });
      return;
    }
    if (!youtubeId) {
      setFeedback({
        type: "error",
        text: "Link do YouTube inválido. Cola o link completo do vídeo."
      });
      return;
    }

    if (!supabase) {
      setFeedback({ type: "error", text: "Sem conexão com o banco." });
      return;
    }

    setSubmitting(true);
    localStorage.setItem("cpps_karaoke_name", name);

    const { error } = await supabase.from("cpps_karaoke").insert({
      singer_name: name,
      song_title: title,
      youtube_id: youtubeId,
      status: "pending"
    });

    setSubmitting(false);

    if (error) {
      setFeedback({ type: "error", text: "Não deu pra enviar. Tenta de novo." });
      return;
    }

    setSongTitle("");
    setYoutubeUrl("");
    setFeedback({ type: "ok", text: "Pronto! Tua música entrou na fila da TV." });
    loadQueue();
  }

  function sendReaction(emoji) {
    if (!channelRef.current) return;
    channelRef.current.send({
      type: "broadcast",
      event: "reaction",
      payload: { emoji, id: `${Date.now()}-${Math.random()}` }
    });
  }

  const nowPlaying = queue.find((item) => item.status === "playing");
  const pending = queue.filter((item) => item.status === "pending");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top, #1b2438 0%, #0b101d 70%)",
        color: "#f8fafc",
        padding: "20px 16px 40px",
        fontFamily: "system-ui, -apple-system, sans-serif"
      }}
    >
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <header style={{ textAlign: "center", marginBottom: 20 }}>
          <div
            style={{
              display: "inline-block",
              padding: "4px 12px",
              borderRadius: 999,
              background: "rgba(251, 191, 36, 0.16)",
              color: "#fbbf24",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1,
              marginBottom: 8
            }}
          >
            CPPS · KARAOKÊ AO VIVO
          </div>
          <h1 style={{ fontSize: 24, margin: 0, fontWeight: 800 }}>
            Pede tua música
          </h1>
          <p style={{ margin: "6px 0 0", fontSize: 13, color: "#94a3b8" }}>
            Cola o link do karaokê no YouTube e solta a voz na TV.
          </p>
        </header>

        {nowPlaying && (
          <div
            style={{
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              borderRadius: 14,
              padding: "12px 14px",
              marginBottom: 16
            }}
          >
            <div style={{ fontSize: 11, color: "#6ee7b7", fontWeight: 700 }}>
              NO PALCO AGORA
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>
              {nowPlaying.song_title}
            </div>
            <div style={{ fontSize: 13, color: "#cbd5e1" }}>
              {nowPlaying.singer_name}
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: 16,
            padding: 16,
            display: "grid",
            gap: 12,
            marginBottom: 18
          }}
        >
          <label style={{ display: "grid", gap: 6, fontSize: 13 }}>
            <span>Seu nome</span>
            <input
              type="text"
              value={singerName}
              onChange={(e) => setSingerName(e.target.value)}
              placeholder="Ex.: Artemísia"
              style={inputStyle}
            />
          </label>

          <label style={{ display: "grid", gap: 6, fontSize: 13 }}>
            <span>Nome da música / artista</span>
            <input
              type="text"
              value={songTitle}
              onChange={(e) => setSongTitle(e.target.value)}
              placeholder="Ex.: Trem das Onze - Karaokê"
              style={inputStyle}
            />
          </label>

          <label style={{ display: "grid", gap: 6, fontSize: 13 }}>
            <span>Link do YouTube</span>
            <input
              type="url"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              style={inputStyle}
            />
          </label>

          {feedback && (
            <div
              style={{
                fontSize: 13,
                padding: "10px 12px",
                borderRadius: 10,
                background:
                  feedback.type === "ok"
                    ? "rgba(16, 185, 129, 0.18)"
                    : "rgba(239, 68, 68, 0.18)",
                color: feedback.type === "ok" ? "#a7f3d0" : "#fecaca"
              }}
            >
              {feedback.text}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            style={{
              padding: "12px 16px",
              borderRadius: 12,
              border: "none",
              background: submitting ? "#475569" : "#f59e0b",
              color: "#0b101d",
              fontWeight: 800,
              fontSize: 15,
              cursor: submitting ? "not-allowed" : "pointer"
            }}
          >
            {submitting ? "Enviando..." : "Entrar na fila"}
          </button>
        </form>

        <section
          style={{
            background: "rgba(255, 255, 255, 0.04)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: 16,
            padding: 14,
            marginBottom: 18
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", marginBottom: 10 }}>
            MANDAR REAÇÃO NA TV
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8 }}>
            {REACTIONS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => sendReaction(emoji)}
                style={{
                  fontSize: 22,
                  padding: "10px 0",
                  borderRadius: 12,
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  background: "rgba(255, 255, 255, 0.06)",
                  cursor: "pointer"
                }}
              >
                {emoji}
              </button>
            ))}
          </div>
        </section>

        <section>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", marginBottom: 8 }}>
            PRÓXIMAS NA FILA ({pending.length})
          </div>
          {pending.length === 0 ? (
            <div style={{ fontSize: 13, color: "#64748b", padding: "12px 0" }}>
              Fila vazia por enquanto — seja o primeiro!
            </div>
          ) : (
            <div style={{ display: "grid", gap: 8 }}>
              {pending.map((item, idx) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 12px",
                    borderRadius: 12,
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.08)"
                  }}
                >
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 999,
                      background: "rgba(245, 158, 11, 0.2)",
                      color: "#fbbf24",
                      display: "grid",
                      placeItems: "center",
                      fontSize: 12,
                      fontWeight: 700,
                      flexShrink: 0
                    }}
                  >
                    {idx + 1}
                  </div>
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
                      {item.song_title}
                    </div>
                    <div style={{ fontSize: 12, color: "#94a3b8" }}>
                      {item.singer_name}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "11px 12px",
  borderRadius: 10,
  border: "1px solid rgba(255, 255, 255, 0.16)",
  background: "rgba(15, 23, 42, 0.85)",
  color: "#f8fafc",
  fontSize: 14,
  outline: "none"
};
