const icons = { frase: "✧", foto: "📷", audio: "🎙", cancion: "♫", video: "▶", carta: "💌" };
const labels = { frase: "Unas palabras", foto: "Un recuerdo", audio: "Un mensaje de voz", cancion: "Una canción", video: "Un momento", carta: "Una carta" };
const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const mexicoDateParts = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Mexico_City",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}).formatToParts(new Date());

const mexicoYear = Number(mexicoDateParts.find(p => p.type === "year").value);
const mexicoMonth = Number(mexicoDateParts.find(p => p.type === "month").value);
const mexicoDay = Number(mexicoDateParts.find(p => p.type === "day").value);

const currentYear = 2026;

const unlockedThrough =
  mexicoYear === currentYear && mexicoMonth === 12
    ? mexicoDay
    : (mexicoYear > currentYear ? 31 : 0);
const firstDay = (new Date(currentYear, 11, 1).getDay() + 6) % 7;

// Cada apertura elige al azar una presentación visual, no cambia el contenido del detalle.
const presentations = ["soft", "letter", "spotlight", "memory"];
const openingLines = [
  "Un pequeño detalle que guardé para ti.",
  "Hoy quería dejarte esto.",
  "Ojalá este momento te saque una sonrisa.",
  "Una cosita especial para acompañar tu día.",
  "Esto me hizo pensar en ti."
];

for (let i = 0; i < firstDay; i++) {
  const empty = document.createElement("div");
  empty.className = "day empty";
  calendar.appendChild(empty);
}

for (let day = 1; day <= 31; day++) {
  const item = calendarContent[day] || { tipo: "frase", titulo: "Para ti", texto: "Un pequeño detalle hecho con cariño. ♡" };
  const button = document.createElement("button");
  button.className = "day" + (day > unlockedThrough ? " locked" : "") +
    (day === today.getDate() && today.getMonth() === 11 && today.getFullYear() === currentYear ? " today" : "");
  button.type = "button";
  button.disabled = day > unlockedThrough;
  button.setAttribute("aria-label", day > unlockedThrough ? `Día ${day}, todavía cerrado` : `Abrir día ${day}`);
  button.innerHTML = `<span class="number">${day}</span><span class="symbol">${day > unlockedThrough ? "♡" : (icons[item.tipo] || "✧")}</span>`;
  if (day <= unlockedThrough) button.addEventListener("click", () => openDay(day, item));
  calendar.appendChild(button);
}

function openDay(day, item) {
  const presentation = presentations[Math.floor(Math.random() * presentations.length)];
  const modalCard = document.querySelector(".modal-card");
  modalCard.className = `modal-card presentation-${presentation}`;

  document.getElementById("modal-icon").textContent = icons[item.tipo] || "♡";
  document.getElementById("modal-type").textContent = labels[item.tipo] || "Un detalle";
  document.getElementById("modal-title").textContent = item.titulo || "Para ti";

  const content = document.getElementById("modal-content");
  content.replaceChildren();

  // Una pequeña introducción cambia al azar para que cada apertura se sienta distinta.
  const intro = document.createElement("p");
  intro.className = "opening-line";
  intro.textContent = openingLines[Math.floor(Math.random() * openingLines.length)];
  content.appendChild(intro);

  if (item.tipo === "foto" && item.archivo) {
    const img = document.createElement("img");
    img.src = item.archivo; img.alt = item.titulo || "Fotografía";
    content.appendChild(img);
  } else if (item.tipo === "audio" && item.archivo) {
    const audio = document.createElement("audio");
    audio.controls = true; audio.preload = "metadata"; audio.src = item.archivo;
    content.appendChild(audio);
  } else if (item.tipo === "video" && item.archivo) {
    const video = document.createElement("video");
    video.controls = true; video.preload = "metadata"; video.src = item.archivo;
    content.appendChild(video);
  } else if (item.tipo === "cancion" && item.url) {
    const a = document.createElement("a");
    a.href = item.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.className = "music-link"; a.textContent = "Escuchar esta canción ♫";
    content.appendChild(a);
  }

  if (item.texto) {
    const p = document.createElement("p");
    p.className = "main-message";
    p.textContent = item.texto;
    content.appendChild(p);
  }

  document.getElementById("modal-day").textContent = `DICIEMBRE · DÍA ${day}`;
  modal.classList.add("visible");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal() {
  modal.classList.remove("visible");
  modal.setAttribute("aria-hidden", "true");
  const media = modal.querySelectorAll("audio, video");
  media.forEach(el => { el.pause(); el.currentTime = 0; });
}
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
