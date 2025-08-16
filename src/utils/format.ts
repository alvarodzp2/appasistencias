export const norm = (s: unknown) => String(s ?? "").trim().toLowerCase();
export const mailDomain = (mail: string) => (mail || "").split("@")[1]?.trim().toLowerCase() ?? "";
