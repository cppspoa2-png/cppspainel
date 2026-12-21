/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import { useEffect, useRef, useState } from "react";

const WEATHER_LABELS = {
  0: "Céu limpo",
  1: "Poucas nuvens",
  2: "Parcial. nublado",
  3: "Nublado",
  45: "Neblina",
  48: "Nevoeiro",
  51: "Garoa leve",
  53: "Garoa",
  61: "Chuva leve",
  63: "Chuva",
  65: "Chuva forte",
  80: "Pancadas leves",
  81: "Pancadas",
  95: "Trovoada"
};

export default function Header({
  coffee = "Cheio",
  coffeeBy = "",
  coffeeTime = "",
  lastSync = "--:--",
  onlineStatus = "local",
  onTriggerMeme
}) {
  const [now, setNow] = useState(new Date());
  const [weather, setWeather] = useState({ temp: "--°C", desc: "Carregando" });
  const clickCount = useRef(0);
  const clickTimer = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=-30.0346&longitude=-51.2177&current=temperature_2m,weather_code&timezone=America%2FSao_Paulo"
        );
        const data = await res.json();
        const temp = Math.round(data?.current?.temperature_2m);
        const code = data?.current?.weather_code;
        setWeather({
          temp: Number.isFinite(temp) ? `${temp}°C` : "--°C",
          desc: WEATHER_LABELS[code] || "Tempo estável"
        });
      } catch {
        setWeather({ temp: "--°C", desc: "Sem leitura" });
      }
    };
    fetchWeather();
    const id = setInterval(fetchWeather, 10 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const handleClockClick = () => {
    clickCount.current += 1;
    clearTimeout(clickTimer.current);
    if (clickCount.current >= 3) {
      clickCount.current = 0;
      onTriggerMeme?.();
      return;
    }
    clickTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, 900);
  };

  const daysToXmas = () => {
    const target = new Date(now.getFullYear(), 11, 25);
    const diff = Math.ceil((target - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / (1000 * 60 * 60 * 24));
    if (diff > 0) return `Faltam ${diff}d para o Natal`;
    if (diff === 0) return "Feliz Natal!";
    return "";
  };

  const coffeeDotClass =
    coffee === "Crítico" ? "crit" : coffee === "Final" ? "warn" : "";

  const statusLabel =
    onlineStatus === "online" ? "Online" : onlineStatus === "syncing" ? "Sincronizando" : "Local";
  const statusColor =
    onlineStatus === "online" ? "#2fa36b" : onlineStatus === "syncing" ? "#d9a441" : "#8fa39b";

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
        <div className="telemetry-chip">
          <span>POA</span>
          <strong>{weather.temp}</strong>
          <span>· {weather.desc}</span>
        </div>

        <div className="telemetry-chip">
          <span className={`coffee-dot ${coffeeDotClass}`} />
          <span>Café:</span>
          <strong>{coffee}</strong>
          {(coffeeBy || coffeeTime) && (
            <span style={{ opacity: 0.8 }}>
              ({[coffeeBy, coffeeTime].filter(Boolean).join(" · ")})
            </span>
          )}
        </div>

        <div className="telemetry-chip">
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: statusColor
            }}
          />
          <strong>{statusLabel}</strong>
          <span>· {lastSync}</span>
        </div>

        <div className="clock-block" onClick={handleClockClick} title="3 cliques: recado interno">
          <div className="clock-time">
            {now.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit"
            })}
          </div>
          <div className="clock-date">
            {now.toLocaleDateString("pt-BR", {
              weekday: "short",
              day: "2-digit",
              month: "short"
            })}
            {daysToXmas() ? ` · ${daysToXmas()}` : ""}
          </div>
        </div>
      </div>
    </header>
  );
}
