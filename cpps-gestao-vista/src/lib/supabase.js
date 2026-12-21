/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.VITE_PUBLIC_SUPABASE_URL ||
  "https://zxpovbwsurxbiucubhmj.supabase.co";

const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_rIFNmvhdRuRhgMuFUmrgKw_m5tY0zQC";

console.log("[CPPS Supabase] URL:", supabaseUrl ? "OK" : "FALTANDO");
console.log("[CPPS Supabase] KEY:", supabaseAnonKey ? "OK" : "FALTANDO");

export const supabase =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;
