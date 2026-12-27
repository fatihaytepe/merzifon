// Emergency path for sustained stalls that the normal sampler discards.
// The bundled automatic quality ladder ends with Performance at 80% and 60%.
let frames = 0, elapsed = 0;
export function resetStalls() {
  frames = elapsed = 0;
}
export function recoverSlowFrames(dt, graphics, active) {
  const auto = graphics.ayar;
  if (!active || graphics.secim !== "oto" || auto.i >= 11 ||
      dt < .085 || dt > 2 || !Number.isFinite(dt)) {
    resetStalls();
    return false;
  }
  frames++;
  elapsed += dt;
  if (frames < 5 || elapsed < 1.6) return false;

  const next = auto.i >= 10 || elapsed / frames > .18 ? 11 : 10;
  resetStalls();
  const before = graphics.simdi;
  const scale = graphics.carpan;
  // Discard samples and queued upgrades from the previous quality tier.
  Object.assign(auto, { i:next, iyi:0, bozuk:0, ilk:null, kilit:0,
    deneme:-1, yukselt:false, bekle:0, ekran:null, yokla:false });
  graphics.kur();
  return before !== graphics.simdi || scale !== graphics.carpan;
}
