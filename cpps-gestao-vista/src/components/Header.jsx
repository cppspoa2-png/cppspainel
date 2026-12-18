/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import { useEffect, useRef, useState } from "react";

function mapWeatherCode(code) {
  if (code === 0) return { label: "Céu limpo", icon: "☀️" };
  if (code === 1) return { label: "Poucas nuvens", icon: "🌤️" };
  if (code === 2) return { label: "Parcial. nublado", icon: "⛅" };
  if (code === 3) return { label: "Nublado", icon: "☁️" };
  if (code === 45 || code === 48) return { label: "Neblina", icon: "🌫️" };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: "Garoa", icon: "🌦️" };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: "Chuva", icon: "🌧️" };
  if ([95, 96, 99].includes(code)) return { label: "Temporal", icon: "⛈️" };
  return { label: "Estável", icon: "🌡️" };
}

export default function Header({ coffee, lastSync, onTriggerMeme }) {
  const [clock, setClock] = useState(new Date());
  const [weather, setWeather] = useState({ temp: "--°C", label: "", icon: "🌡️" });
  const clicksRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=-30.0346&longitude=-51.2177&current=temperature_2m,weather_code"
        );
        const data = await res.json();
        const info = mapWeatherCode(data.current.weather_code);
        setWeather({
          temp: `${Math.round(data.current.temperature_2m)}°C`,
          label: info.label,
          icon: info.icon
        });
      } catch {
        setWeather({ temp: "POA", label: "Indisponível", icon: "🌡️" });
      }
    };
    fetchWeather();
    const id = setInterval(fetchWeather, 15 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const handleClockClick = () => {
    clicksRef.current += 1;
    clearTimeout(timerRef.current);
    if (clicksRef.current >= 3) {
      clicksRef.current = 0;
      onTriggerMeme();
    } else {
      timerRef.current = setTimeout(() => {
        clicksRef.current = 0;
      }, 700);
    }
  };

  const coffeeClass = coffee.toLowerCase().includes("crítico")
    ? "coffee-dot crit"
    : coffee.toLowerCase().includes("final")
    ? "coffee-dot warn"
    : "coffee-dot";

  return (
    <header className="inst-header">
      <div className="brand-group">
        <div className="brand-mark">CPPS</div>
        <div className="brand-titles">
          <h1>
            CPPS <span className="divider">·</span> Gestão à Vista
          </h1>
          <p>Coordenação de Políticas Públicas de Saúde · SMS Porto Alegre</p>
        </div>
      </div>

      <div className="header-telemetry">
        <div className="telemetry-chip" title="Condição climática em Porto Alegre">
          <span>{weather.icon}</span>
          <span>POA</span>
          <strong>{weather.temp}</strong>
          {weather.label && (
            <span style={{ color: "var(--text-muted)", fontSize: "0.85em" }}>
              · {weather.label}
            </span>
          )}
        </div>
        <div className="telemetry-chip" title="Status do café na CPPS">
          <span className={coffeeClass} />
          <span>
            Café: <strong>{coffee}</strong>
          </span>
        </div>
        <div className="telemetry-chip">
          <span>
            Sync: <strong>{lastSync}</strong>
          </span>
        </div>
        <div
          className="clock-block"
          onClick={handleClockClick}
          title="3 cliques ou tecla M para recado interno"
        >
          <div className="clock-time">
            {clock.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit"
            })}
          </div>
          <div className="clock-date">
            {clock.toLocaleDateString("pt-BR", {
              weekday: "long",
              day: "2-digit",
              month: "long",
              year: "numeric"
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
