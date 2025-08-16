import type { Attendance } from "./types";

export function loadAttendance(userId: string): Attendance[] {
  try {
    return JSON.parse(localStorage.getItem(`att:${userId}`) || "[]") as Attendance[];
  } catch {
    return [];
  }
}

export function saveAttendance(userId: string, list: Attendance[]) {
  localStorage.setItem(`att:${userId}`, JSON.stringify(list));
}

export function loadAllAttendance(): Array<Attendance & { userKey: string }> {
  const out: Array<Attendance & { userKey: string }> = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i) || "";
    if (!k.startsWith("att:")) continue;
    try {
      const userKey = k.substring(4);
      const arr = JSON.parse(localStorage.getItem(k) || "[]") as Attendance[];
      arr.forEach((r) => out.push({ ...r, userKey }));
    } catch {
      /* ignore */
    }
  }
  return out;
}
