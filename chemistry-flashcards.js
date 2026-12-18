const cards = [
  { question: "Prefix for 10¹²", details: ["Prefix: Tera", "Symbol: T", "Value: 1,000,000,000,000", "Power of 10: 10¹²"] },
  { question: "Prefix for 10⁹", details: ["Prefix: Giga", "Symbol: G", "Value: 1,000,000,000", "Power of 10: 10⁹"] },
  { question: "Prefix for 10⁶", details: ["Prefix: Mega", "Symbol: M", "Value: 1,000,000", "Power of 10: 10⁶"] },
  { question: "Prefix for 10³", details: ["Prefix: Kilo", "Symbol: k", "Value: 1,000", "Power of 10: 10³"] },
  { question: "Prefix for 10²", details: ["Prefix: Hecto", "Symbol: h", "Value: 100", "Power of 10: 10²"] },
  { question: "Prefix for 10¹", details: ["Prefix: Deca", "Symbol: da", "Value: 10", "Power of 10: 10¹"] },
  { question: "Base unit", details: ["Prefix: Base unit", "Symbol: —", "Value: 1", "Power of 10: 10⁰"] },
  { question: "Prefix for 10⁻¹", details: ["Prefix: Deci", "Symbol: d", "Value: 0.1", "Power of 10: 10⁻¹"] },
  { question: "Prefix for 10⁻²", details: ["Prefix: Centi", "Symbol: c", "Value: 0.01", "Power of 10: 10⁻²"] },
  { question: "Prefix for 10⁻³", details: ["Prefix: Milli", "Symbol: m", "Value: 0.001", "Power of 10: 10⁻³"] },
  { question: "Prefix for 10⁻⁶", details: ["Prefix: Micro", "Symbol: μ", "Value: 0.000001", "Power of 10: 10⁻⁶"] },
  { question: "Prefix for 10⁻⁹", details: ["Prefix: Nano", "Symbol: n", "Value: 0.000000001", "Power of 10: 10⁻⁹"] },
  { question: "Prefix for 10⁻¹²", details: ["Prefix: Pico", "Symbol: p", "Value: 0.000000000001", "Power of 10: 10⁻¹²"] }
];

let currentPosition = 0;
let visibleCards = cards.map((_, index) => index);
let answerVisible = false;

const questionElement = document.querySelector("#question");
const countElement = document.querySelector("#card-count");
const revealButton = document.querySelector("#reveal-button");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");

function renderCard() {
  const card = cards[visibleCards[currentPosition]];
  answerVisible = false;
  questionElement.textContent = card.question;
  countElement.textContent = `Flashcard ${currentPosition + 1} of ${visibleCards.length}`;
  revealButton.textContent = "Show the answer";
  const progress = ((currentPosition + 1) / visibleCards.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuemax", String(visibleCards.length));
  progressTrack.setAttribute("aria-valuenow", String(currentPosition + 1));
}

revealButton.addEventListener("click", () => {
  if (!answerVisible) {
    const card = cards[visibleCards[currentPosition]];
    questionElement.textContent = card.details.join(" · ");
    revealButton.textContent = "Next card";
    answerVisible = true;
  } else {
    currentPosition = currentPosition === visibleCards.length - 1 ? 0 : currentPosition + 1;
    renderCard();
  }
});

document.querySelector("#shuffle-button").addEventListener("click", () => {
  for (let index = visibleCards.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [visibleCards[index], visibleCards[swapIndex]] = [visibleCards[swapIndex], visibleCards[index]];
  }
  currentPosition = 0;
  renderCard();
});

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target instanceof HTMLButtonElement) return;
  if (event.key === "Enter" || event.key === " ") revealButton.click();
});

renderCard();
