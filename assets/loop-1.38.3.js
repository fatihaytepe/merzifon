// Keep a single rAF chain. Some embedded browsers schedule rAF at 1 Hz
// even in a focused, visible window while normal timers still run at 60 Hz.
export function startGameLoop(frame) {
  const period = 1000 / 60;
  const stalled = 125;
  let lastRaf = performance.now(), lastFrame = lastRaf;
  let timer, fallback = false, healthy = 0, due = lastRaf;

  function active() {
    return !document.hidden && document.hasFocus();
  }
  function arm(delay) {
    clearTimeout(timer);
    timer = setTimeout(check, Math.max(1, Math.ceil(delay)));
  }
  function reset() {
    clearTimeout(timer);
    healthy = 0;
    fallback = false;
    lastRaf = performance.now();
    if (active()) arm(stalled);
  }
  function check() {
    if (!active()) return;
    const now = performance.now();
    if (!fallback) {
      const gap = now - lastRaf;
      if (gap < stalled) return arm(stalled - gap);
      fallback = true;
      healthy = 0;
      due = now;
    }
    // Never replay missed ticks in a burst after a slow frame.
    due = Math.max(due + period, now + period * .75);
    arm(due - now);
    if (now - lastFrame >= period * .75) {
      lastFrame = now;
      frame(now);
    }
  }
  function paint(timestamp) {
    requestAnimationFrame(paint);
    const now = performance.now();
    const gap = now - lastRaf;
    lastRaf = now;
    if (fallback) {
      healthy = gap < 50 ? healthy + 1 : 0;
      if (healthy < 3) return;
      reset();
      if (timestamp - lastFrame < period * .75) return;
    }
    if (timestamp <= lastFrame) return;
    lastFrame = timestamp;
    frame(timestamp);
  }
  document.addEventListener("visibilitychange", reset);
  window.addEventListener("focus", reset);
  window.addEventListener("blur", reset);
  reset();
  requestAnimationFrame(paint);
}
