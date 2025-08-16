import { Capacitor } from '@capacitor/core';
import { Http, HttpResponse } from '@capacitor/http';

export type UserRecord = {
  record: string;
  id: string;           // cédula
  lastnames: string;
  names: string;
  mail: string;
  phone: string;
  user: string;
};

const API_URL = import.meta.env.VITE_API_URL as string;

function withTimeout<T>(p: Promise<T>, ms = 10000) {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("Timeout de red")), ms);
    p.then(v => { clearTimeout(t); resolve(v); })
     .catch(e => { clearTimeout(t); reject(e); });
  });
}

// Función central para obtener JSON
async function fetchJson(url: string) {
  if (Capacitor.getPlatform() === 'web') {
    // Web: fetch normal
    const res = await withTimeout(fetch(url));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  } else {
    // Móvil: Capacitor Http (sin problemas de CORS)
    const options = { url, method: 'GET' };
    const response: HttpResponse = await withTimeout(Http.request(options));
    // Tipamos explícitamente la data
    return response.data as UserRecord[];
  }
}

// Exporta función de uso general
export async function fetchExamen() {
  try {
    return await fetchJson(API_URL) as UserRecord[];
  } catch (err) {
    console.error("Error al obtener examen:", err);
    return [];
  }
}
