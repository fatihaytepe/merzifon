// Safari on phones can lose the WebGL context during overlapping scene loads.
export const applePhone = /iPhone|iPod/.test(navigator.userAgent);

export async function loadPhoneActors(ids, models, progress, idle, stopped) {
  const unique = [...new Set(ids)];
  for (let i=0; i<unique.length; i+=2) {
    if (stopped()) return;
    const batch = unique.slice(i,i+2);
    await models.bekle(batch);
    await idle();
    progress(i+batch.length,unique.length);
    await new Promise(resolve=>setTimeout(resolve, 0));
  }
}

export function phoneResize(resize) {
  let timer;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(resize, 150);
  };
}

// On slow frames, spend less time on distant meshes and reflection updates.
// Keep the full frame, nearby characters and texture resolution unchanged.
let count=0, seconds=0, slow=0, fast=0;
export let phoneBusy=false;
export function phoneSample(dt, level, playing) {
  if (!applePhone) return;
  if (level.ad!=="orta") {
    count=seconds=slow=fast=0;
    phoneBusy=false;
    return;
  }
  if (!playing || dt<=0 || dt>.25) {
    count=seconds=slow=fast=0;
    return;
  }
  seconds+=dt;
  count++;
  if (seconds<1) return;
  const fps=count/seconds;
  count=seconds=0;
  slow=fps<38?slow+1:0;
  fast=fps>50?fast+1:0;
  if (slow>=2) phoneBusy=true;
  if (fast>=6) phoneBusy=false;
  level.aynaMs=phoneBusy?130:83;
}
