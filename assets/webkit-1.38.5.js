// Keep the WebGL context independent of the quality selected at launch on WebKit.
// Context multisampling cannot be switched off later by the in-game settings.
export function isAppleWebKit(ua) {
  return /AppleWebKit/i.test(ua) && !/Chrome\/|Chromium\/|Edg\/|OPR\//i.test(ua);
}

export function tuneMedium(settings, webkit) {
  const level = settings.simdi;
  if (!webkit || level.ad !== "orta") return;
  // Use the existing shadow cadence from Low while retaining Medium resolution.
  level.gHer = 2;
  level.aynaMs = 83;
  if (settings.mobil) {
    level.piksel = Math.min(level.piksel, 1100000);
    level.golgeUzak = 12;
    level.ani = 8;
  }
}
