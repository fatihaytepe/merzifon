// v1.38.2 persisted its emergency 60/80% profile even on fast machines.
// Re-evaluate only affected automatic profiles, retaining safety history.
export function reassessGraphics(renderer, override) {
  try {
    if (override || (localStorage.getItem("merzifon-grafik") || "oto") !== "oto") return;
    const marker = "merzifon-oto-reassessed-1384";
    if (localStorage.getItem(marker)) return;
    const saved = JSON.parse(localStorage.getItem("merzifon-oto"));
    if (saved && [10,11].includes(saved.i) && /RTX|GTX|Radeon.*RX|Apple M\d|Arc\b/i.test(renderer)
        && !Object.keys(saved.kopma || {}).length && !Object.keys(saved.kotu || {}).length) {
      // The game's own initializer selects the tier for this GPU.
      delete saved.i;
      localStorage.setItem("merzifon-oto", JSON.stringify(saved));
    }
    localStorage.setItem(marker,"1");
  } catch { /* Storage can be unavailable in private browser sessions. */ }
}
