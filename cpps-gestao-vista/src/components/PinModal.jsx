/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import { useEffect, useRef, useState } from "react";

export default function PinModal({ open, expectedPin, onSuccess, onClose }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setPin("");
      setError(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin === expectedPin) {
      onSuccess();
    } else {
      setError(true);
      setPin("");
    }
  };

  return (
    <div
      className="admin-backdrop open"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "min(360px, 100%)",
          background: "var(--bg-surface)",
          border: "1px solid var(--accent-amber-border)",
          borderRadius: "var(--radius-lg)",
          padding: "1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          boxShadow: "0 20px 50px rgba(0,0,0,0.55)"
        }}
      >
        <div>
          <strong style={{ fontSize: "1.05rem" }}>Acesso ao Modo Gestão</strong>
          <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
            Digite o PIN de 4 dígitos para editar o painel.
          </p>
        </div>

        <input
          ref={inputRef}
          type="password"
          inputMode="numeric"
          maxLength={6}
          value={pin}
          onChange={(e) => {
            setPin(e.target.value);
            setError(false);
          }}
          placeholder="••••"
          style={{
            width: "100%",
            textAlign: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "1.6rem",
            letterSpacing: "0.5em",
            padding: "0.65rem",
            background: "var(--bg-base)",
            border: `1px solid ${error ? "#c93b4b" : "var(--border-strong)"}`,
            borderRadius: "var(--radius-sm)",
            color: "var(--text-primary)"
          }}
        />

        {error && (
          <small style={{ color: "#f28d98", textAlign: "center" }}>
            PIN incorreto. Tente novamente.
          </small>
        )}

        <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
          <button type="button" className="btn" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            Entrar
          </button>
        </div>
      </form>
    </div>
  );
}
