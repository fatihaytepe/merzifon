// Keep the original Medium pixel budget, MSAA, draw distance and shadow size.
// Reduce repeated work instead of scaling the whole frame down.
export function tuneMedium(settings) {
  const level = settings.simdi;
  if (level.ad !== "orta") return;
  level.gHer = 2;
  level.aynaMs = 83;
}

export function sampleQuality(settings, fps, seconds, stats) {
  // Explicit Medium stays sharp. Auto and context-loss protection still own
  // their resolution choices, including scene-specific recovery.
  if (settings.secim === "orta" && settings.simdi.ad === "orta" && !settings.koruma)
    return false;
  return settings.olc(fps, seconds, stats);
}

export function animationDelay(actor, distanceSq, level, mobile, speaking) {
  if (actor.oyunda) return mobile ? .03 : 0;
  if (level.ad === "orta" && !speaking && !actor.surus && !actor.es &&
      !actor.top && !actor.sarki && !actor.konusur) {
    if (distanceSq > 40 ** 2) return .099;
    if (distanceSq > 22 ** 2 && distanceSq < (level.ani * 2.5) ** 2) return .049;
  }
  return distanceSq < (level.ani * 2.5) ** 2 ? .03 : .066;
}

export function selectMirrors(scene, camera, frustum, level) {
  const rangeSq = level.ayna ** 2;
  for (const mirror of scene.aynalar) {
    mirror.visible = mirror.position.distanceToSquared(camera.position) < rangeSq &&
      (level.ad !== "orta" || frustum.intersectsObject(mirror));
  }
}
