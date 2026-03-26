// ===== RELÓGIO =====
const horas    = document.getElementById("horas");
const minutos  = document.getElementById("minutos");
const segundos = document.getElementById("segundos");

function pad(n) {
  return n < 10 ? "0" + n : String(n);
}

function atualizarRelogio() {
  const agora = new Date();
  horas.textContent    = pad(agora.getHours());
  minutos.textContent  = pad(agora.getMinutes());
  segundos.textContent = pad(agora.getSeconds());
}

// Executa imediatamente e depois a cada segundo
atualizarRelogio();
setInterval(atualizarRelogio, 1000);
