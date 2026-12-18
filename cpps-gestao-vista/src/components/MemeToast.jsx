/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

export default function MemeToast({ message }) {
  return (
    <div className={`meme-toast ${message ? "show" : ""}`}>     
      <small>Plantão interno · CPPS</small>
      <p>{message}</p>
    </div>
  );
  
}
