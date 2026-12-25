// Verified against aistudio.google.com/docs/deprecations and /pricing (2026-12-25):
// "gemini-3.5-flash-lite" is stable, free-tier-eligible and Google's replacement for
// "gemini-2.5-flash", which was shut down on 2026-12-01.
// Keep it a settings-overridable constant, never hardcode it at call sites.
export const DEFAULT_MODEL = "gemini-3.5-flash-lite";
