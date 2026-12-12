export const isHttpUrl = (value: string): boolean => /^https?:\/\//i.test(value.trim());

export const isBrowserUrl = (value: string): boolean => /^(https?:\/\/|file:\/\/)/i.test(value.trim());

export const hasQueryPlaceholder = (path: string): boolean => isHttpUrl(path) && path.includes("{query}");

export function buildLaunchUrl(rawPath: string, promptText?: string, defaultArgs?: string): string {
  const trimmed = rawPath.trim();
  if (!isHttpUrl(trimmed)) return trimmed;
  const value = (promptText !== undefined ? promptText : (defaultArgs ?? "")).trim();
  if (trimmed.includes("{query}")) {
    return trimmed.split("{query}").join(encodeURIComponent(value));
  }
  if (value && trimmed.endsWith("=")) {
    return `${trimmed}${encodeURIComponent(value)}`;
  }
  return trimmed;
}

export const AI_URL_TEMPLATES = [
  { label: "ChatGPT", name: "ChatGPT", path: "https://chatgpt.com/?prompt={query}", group: "AI", icon: "chat" as const },
  { label: "Claude", name: "Claude", path: "https://claude.ai/new?q={query}", group: "AI", icon: "chat" as const },
  { label: "Perplexity", name: "Perplexity", path: "https://www.perplexity.ai/search/?q={query}", group: "AI", icon: "chat" as const },
] as const;
