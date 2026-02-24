/*
 * Minimal UI manager used by main.ts.
 * Stores recent prompts for quick UX continuity.
 */

const HISTORY_KEY = "portfolio-agent-chat-history";
const MAX_ITEMS = 20;

export class UIManager {
  saveToHistory(message: string): void {
    const trimmed = message.trim();
    if (!trimmed) return;

    const existing = this.getHistory().filter((m) => m !== trimmed);
    existing.unshift(trimmed);
    const bounded = existing.slice(0, MAX_ITEMS);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(bounded));
  }

  getHistory(): string[] {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
    } catch {
      return [];
    }
  }
}
