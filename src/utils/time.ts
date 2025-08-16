// Devuelve partes de fecha/hora actuales con padding
export function nowParts(d = new Date()) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const fecha = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const hora = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  return { fecha, hora };
}

/** "Puntual" si retraso < 15 min; "Atraso" si retraso ≥ 15 min. (Antes de la hora = Puntual.) */
export function computeEstado(
  hhmm: string,
  ref: Date = new Date()
): { estado: "Puntual" | "Atraso"; diffMin: number } {
  const [hh, mm] = hhmm.split(":").map(Number);
  const start = new Date(ref);
  start.setHours(hh, mm, 0, 0);
  const diffMin = Math.floor((ref.getTime() - start.getTime()) / 60000);
  const estado: "Puntual" | "Atraso" = diffMin < 15 ? "Puntual" : "Atraso";
  return { estado, diffMin };
}

export function formatHHMMSS(totalSeconds: number) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const s = Math.max(0, totalSeconds);
  const hh = Math.floor(s / 3600);
  const mm = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}`;
}

export function diaSemanaES(fechaYYYYMMDD: string) {
  const [y, m, d] = fechaYYYYMMDD.split("-").map(Number);
  const f = new Date(y, (m - 1), d);
  const dias = ["Domingo","Lunes","Martes","Miercoles","Jueves","Viernes","Sabado"];
  return dias[f.getDay()];
}
