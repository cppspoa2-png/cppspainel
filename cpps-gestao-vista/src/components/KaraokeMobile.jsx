/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import React, { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabase";
import { extractYouTubeId } from "../utils/youtube";

const REACTIONS = ["👏", "🔥", "😂", "🎤", "❤️", "✨"];
const YT_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

export default function KaraokeMobile() {
  const [singerName, setSingerName] = useState(
    () => localStorage.getItem("cpps_karaoke_name") || ""
  );
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [selected, setSelected] = useState(null);
  const [manualUrl, setManualUrl] = useState("");
  const [manualTitle, setManualTitle] = useState("");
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

  async function handleSearch(e) {
    e.preventDefault();
    setFeedback(null);
    const term = query.trim();
    if (!term) return;

    if (!YT_API_KEY) {
      setFeedback({
        type: "error",
        text: "Busca automática ainda não configurada. Cole o link do YouTube abaixo."
      });
      return;
    }

    setSearching(true);
    setSelected(null);

    try {
      const searchText = term.toLowerCase().includes("karaok")
        ? term
        : `${term} karaoke`;
      const url =
        `https://www.googleapis.com/youtube/v3/search` +
        `?part=snippet&type=video&videoEmbeddable=true&maxResults=6` +
        `&q=${encodeURIComponent(searchText)}&key=${YT_API_KEY}`;

      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok || !Array.isArray(data.items)) {
        setFeedback({
          type: "error",
          text: "Não foi possível buscar agora. Tente colar o link abaixo."
        });
        setResults([]);
        return;
      }

      setResults(
        data.items.map((item) => ({
          id: item.id.videoId,
          title: item.snippet.title,
          channel: item.snippet.channelTitle,
          thumb: item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url
        }))
      );
    } catch {
      setFeedback({
        type: "error",
        text: "Erro de conexão na busca. Cole o link do YouTube abaixo."
      });
    } finally {
      setSearching(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFeedback(null);

    const name = singerName.trim();
    if (!name) {
      setFeedback({ type: "error", text: "Coloca teu nome para entrar na fila." });
      return;
    }

    const youtubeId = selected ? selected.id : extractYouTubeId(manualUrl);
    const title = selected ? selected.title : manualTitle.trim();

    if (!youtubeId) {
      setFeedback({
        type: "error",
        text: "Escolha uma música na busca ou cole um link válido do YouTube."
      });
      return;
    }
    if (!title) {
      setFeedback({ type: "error", text: "Escreve o nome da música." });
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

    setSelected(null);
    setResults([]);
    setQuery("");
    setManualUrl("");
    setManualTitle("");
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
        <header style={{ textAlign: "center", marginBottom: 18 }}>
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
            Busca direto no YouTube ou cola o link e entra na fila.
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

        <div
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

          <form onSubmit={handleSearch} style={{ display: "grid", gap: 8 }}>
            <span style={{ fontSize: 13 }}>Buscar no YouTube</span>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex.: Evidências, Alcione, Djavan..."
                style={{ ...inputStyle, flex: 1 }}
              />
              <button
                type="submit"
                disabled={searching}
                style={{
                  padding: "0 14px",
                  borderRadius: 10,
                  border: "none",
                  background: "#38bdf8",
                  color: "#0b101d",
                  fontWeight: 800,
                  cursor: searching ? "not-allowed" : "pointer"
                }}
              >
                {searching ? "..." : "Buscar"}
              </button>
            </div>
          </form>

          {results.length > 0 && (
            <div style={{ display: "grid", gap: 8 }}>
              {results.map((item) => {
                const isPicked = selected?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelected(item)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      textAlign: "left",
                      padding: 8,
                      borderRadius: 12,
                      border: isPicked
                        ? "2px solid #f59e0b"
                        : "1px solid rgba(255, 255, 255, 0.12)",
                      background: isPicked
                        ? "rgba(245, 158, 11, 0.18)"
                        : "rgba(15, 23, 42, 0.7)",
                      color: "#f8fafc",
                      cursor: "pointer"
                    }}
                  >
                    {item.thumb && (
                      <img
                        src={item.thumb}
                        alt=""
                        style={{
                          width: 72,
                          height: 44,
                          objectFit: "cover",
                          borderRadius: 8,
                          flexShrink: 0
                        }}
                      />
                    )}
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          lineHeight: 1.25
                        }}
                      >
                        {item.title}
                      </div>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>
                        {item.channel}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          <details style={{ fontSize: 13, color: "#cbd5e1" }}>
            <summary style={{ cursor: "pointer", padding: "4px 0" }}>
              Prefere colar o link do YouTube?
            </summary>
            <div style={{ display: "grid", gap: 8, marginTop: 8 }}>
              <input
                type="text"
                value={manualTitle}
                onChange={(e) => {
                  setSelected(null);
                  setManualTitle(e.target.value);
                }}
                placeholder="Nome da música / artista"
                style={inputStyle}
              />
              <input
                type="url"
                value={manualUrl}
                onChange={(e) => {
                  setSelected(null);
                  setManualUrl(e.target.value);
                }}
                placeholder="https://www.youtube.com/watch?v=..."
                style={inputStyle}
              />
            </div>
          </details>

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
            type="button"
            onClick={handleSubmit}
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
        </div>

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
