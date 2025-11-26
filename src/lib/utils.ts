// src/lib/utils.ts
export const cn = (...parts: Array<string | false | null | undefined>) => {
    return parts.filter(Boolean).join(" ");
  };
  