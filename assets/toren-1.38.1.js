const pin = document.getElementById("torenYon");
const hud = document.getElementById("ust");
let point;

export function updateCeremony(game, camera, target) {
  if (!target || !game.toren || game.toren.t >= 0 || game.mekan !== "bahce" ||
      game.gun.evre !== "sabah" || hud.hidden) {
    if (!pin.hidden) pin.hidden = true;
    return;
  }
  const player = game.oyuncu.poz;
  const distance = Math.hypot(player.x-target.x, player.z-target.z);
  if (distance < 1.6) {
    pin.hidden = true;
    return;
  }
  point ??= camera.position.clone();
  point.copy(target).applyMatrix4(camera.matrixWorldInverse);
  const behind = point.z >= -0.01;
  if (!behind) point.applyMatrix4(camera.projectionMatrix);
  const limit = Math.max(0, 1-144/innerWidth);
  const edge = behind || Math.abs(point.x)>limit;
  const side = point.x < 0 ? -1 : 1;
  const x = edge ? side*limit : point.x;
  const y = edge ? 0 : point.y;
  const label = (edge && side<0 ? "← " : "") + "Sıra · " + Math.round(distance) + " m" + (edge && side>0 ? " →" : "");
  if (pin.textContent !== label) pin.textContent = label;
  pin.classList.toggle("kenar",edge);
  pin.style.left = Math.round((1+x)*innerWidth/2)+"px";
  pin.style.top = Math.round(Math.max(110,Math.min(innerHeight*.76,(1-y)*innerHeight/2-12)))+"px";
  if (pin.hidden) pin.hidden = false;
}
