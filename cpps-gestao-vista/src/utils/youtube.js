/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

export function extractYouTubeId(input) {
  if (!input) return null;
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && id.length === 11 ? id : null;
    }

    if (host.includes("youtube.com")) {
      const v = url.searchParams.get("v");
      if (v && v.length === 11) return v;

      const parts = url.pathname.split("/").filter(Boolean);
      const markerIndex = parts.findIndex((p) =>
        ["embed", "shorts", "live", "v"].includes(p)
      );
      if (markerIndex !== -1 && parts[markerIndex + 1]) {
        const id = parts[markerIndex + 1].slice(0, 11);
        return id.length === 11 ? id : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}
