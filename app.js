const cardEl = document.getElementById("card");
const topicBadge = document.getElementById("cardTopic");
const frontEl = document.getElementById("cardFront");
const backEl = document.getElementById("cardBack");
const statusLine = document.getElementById("statusLine");
const progressFill = document.getElementById("progressFill");
const topicSelect = document.getElementById("topicSelect");

let knownIds = new Set();
try {
  knownIds = new Set(JSON.parse(localStorage.getItem("cs_known_cards") || "[]"));
} catch {
  knownIds = new Set();
}
let customCards = [];
try {
  customCards = JSON.parse(localStorage.getItem("cs_custom_cards") || "[]");
} catch {
  customCards = [];
}
let deck = [...BASE_CARDS, ...customCards];
let idx = 0;
let flipped = false;

function render() {
  if (!deck.length) {
    frontEl.textContent = "No cards in this filter.";
    backEl.classList.add("hidden");
    statusLine.textContent = "";
    progressFill.style.width = "0%";
    return;
  }
  const c = deck[idx];
  topicBadge.textContent = c.topic;
  frontEl.textContent = c.q;
  backEl.textContent = c.a;
  backEl.classList.toggle("hidden", !flipped);
  const isKnown = knownIds.has(c.id);
  document.getElementById("knowBtn").textContent = isKnown ? "Known (Undo)" : "Mark Known";
  statusLine.textContent = `Card ${idx + 1} of ${deck.length} | Known: ${knownIds.size}`;
  progressFill.style.width = `${((idx + 1) / deck.length) * 100}%`;
}

function flip() {
  flipped = !flipped;
  function loadDeck() {
  const topic = topicSelect.value;
  const reviewOnly = document.getElementById("reviewOnly").checked;
  const pool = [...BASE_CARDS, ...customCards];
  deck = pool.filter(c => (topic === "all" || c.topic === topic) && (!reviewOnly || !knownIds.has(c.id)));
  idx = 0;
  flipped = false;
  render();
}

document.getElementById("shuffleBtn").addEventListener("click", () => {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  idx = 0;
  flipped = false;
  render();
});

document.getElementById("reviewOnly").addEventListener("change", loadDeck);
topicSelect.addEventListener("change", loadDeck);
document.addEventListener("keydown", (e) => {
  if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
  if (e.code === "Space") { e.preventDefault(); flip(); }
  else if (e.key === "ArrowRight") move(1);
  else if (e.key === "ArrowLeft") move(-1);
  else if (e.key.toLowerCase() === "k") document.getElementById("knowBtn").click();
});

document.getElementById("customForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = document.getElementById("newQ").value.trim();
  const a = document.getElementById("newA").value.trim();
  const topic = document.getElementById("newTopic").value;
  if (!q || !a) return;
  customCards.push({ id: "u-" + Date.now(), topic, q, a });
  localStorage.setItem("cs_custom_cards", JSON.stringify(customCards));
  e.target.reset();
  document.getElementById("resetProgressBtn").addEventListener("click", () => {
  knownIds.clear();
  localStorage.removeItem("cs_known_cards");
  loadDeck();
});

loadDeck();
});

loadDeck();
}

function move(delta) {
  if (!deck.length) return;
  idx = (idx + delta + deck.length) % deck.length;
  flipped = false;
  render();
}

document.getElementById("prevBtn").addEventListener("click", () => move(-1));
document.getElementById("nextBtn").addEventListener("click", () => move(1));
cardEl.addEventListener("click", flip);
document.getElementById("flipBtn").addEventListener("click", flip);
document.getElementById("knowBtn").addEventListener("click", () => {
  if (!deck.length) return;
  const id = deck[idx].id;
  if (knownIds.has(id)) knownIds.delete(id);
  else knownIds.add(id);
  localStorage.setItem("cs_known_cards", JSON.stringify([...knownIds]));
  render();
});
render();
