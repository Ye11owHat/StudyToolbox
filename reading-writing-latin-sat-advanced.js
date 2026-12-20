const cards = [
  { term: "Acer", meaning: "Sharp", examples: "Acerbic" },
  { term: "Alt", meaning: "High", examples: "Altruism*" },
  { term: "Amb", meaning: "Both, around", examples: "Ambiguous" },
  { term: "Art", meaning: "Skill", examples: "Artisan" },
  { term: "Brev", meaning: "Short", examples: "Brevity" },
  { term: "Cad / Cas", meaning: "Fall", examples: "Casualty" },
  { term: "Cand", meaning: "Bright, white", examples: "Candid" },
  { term: "Carn", meaning: "Flesh", examples: "Carnal" },
  { term: "Celer", meaning: "Swift", examples: "Accelerate" },
  { term: "Cern", meaning: "Distinguish", examples: "Discern" },
  { term: "Civ", meaning: "Citizen", examples: "Civil" },
  { term: "Clar", meaning: "Clear", examples: "Clarify" },
  { term: "Corp", meaning: "Body", examples: "Corporeal" },
  { term: "Curr / Curs", meaning: "Run", examples: "Concurrent" },
  { term: "Deb", meaning: "Owe", examples: "Debtor" },
  { term: "Dur", meaning: "Last, endure", examples: "Durable" },
  { term: "Err", meaning: "Wander", examples: "Erratic" },
  { term: "Grav", meaning: "Heavy, serious", examples: "Grave" },
  { term: "Hab", meaning: "Have, hold", examples: "Inhabit" },
  { term: "Her / Hes", meaning: "Stick, cling", examples: "Adhere" },
  { term: "Liber", meaning: "Free", examples: "Liberate" },
  { term: "Loqu", meaning: "Speak", examples: "Loquacious" },
  { term: "Min", meaning: "Small, less", examples: "Minimize" },
  { term: "Mir", meaning: "Wonder", examples: "Miracle" },
  { term: "Mon", meaning: "Warn", examples: "Admonish" },
  { term: "Noc", meaning: "Harm", examples: "Innocuous" },
  { term: "Omni", meaning: "All", examples: "Omnipotent" },
  { term: "Pell / Puls", meaning: "Push, drive", examples: "Compel" },
  { term: "Plen", meaning: "Full", examples: "Plentiful" },
  { term: "Prob", meaning: "Test, prove", examples: "Probable" },
  { term: "Reg", meaning: "Rule", examples: "Regulate" },
  { term: "Rid / Ris", meaning: "Laugh", examples: "Derision" },
  { term: "Sol", meaning: "Alone", examples: "Solitary" },
  { term: "Tac", meaning: "Silent", examples: "Taciturn" },
  { term: "Termin", meaning: "End, boundary", examples: "Terminate" },
  { term: "Urb", meaning: "City", examples: "Urban" },
  { term: "Val", meaning: "Worth, strength", examples: "Validate" },
  { term: "Ven", meaning: "Come", examples: "Convene" },
  { term: "Viv", meaning: "Live", examples: "Revive" }
];

let currentPosition = 0;
let visibleCards = cards.map((_, index) => index);
let answerVisible = false;

const termElement = document.querySelector("#latin-term");
const cardLabel = document.querySelector("#card-label");
const cardCount = document.querySelector("#card-count");
const setLabel = document.querySelector("#set-label");
const revealButton = document.querySelector("#reveal-button");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const categoryPill = document.querySelector("#category-pill");

function renderCard() {
  const card = cards[visibleCards[currentPosition]];
  answerVisible = false;
  cardLabel.textContent = "LATIN ROOT";
  termElement.textContent = card.term;
  cardCount.textContent = `Card ${currentPosition + 1} of ${visibleCards.length}`;
  setLabel.textContent = `${visibleCards.length} advanced SAT Latin root flashcards`;
  categoryPill.textContent = "ROOT";
  revealButton.textContent = "Show the meaning";
  const progress = ((currentPosition + 1) / visibleCards.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuemax", String(visibleCards.length));
  progressTrack.setAttribute("aria-valuenow", String(currentPosition + 1));
}

function appendBoldExamples(container, examples, term) {
  container.append(document.createTextNode("Example words: "));
  const variants = term
    .replace(/^-/, "")
    .replace(/-$/, "")
    .split("/")
    .map((variant) => variant.trim().replace(/^-|-$/, ""));
  const pattern = variants
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map((variant) => variant.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");

  if (!pattern) {
    container.append(document.createTextNode(examples));
    return;
  }

  const matcher = new RegExp(`(${pattern})`, "ig");
  const exampleParts = examples.split(/(,\s*)/);

  exampleParts.forEach((part) => {
    if (/^,\s*$/.test(part)) {
      container.append(document.createTextNode(part));
      return;
    }

    let lastIndex = 0;
    for (const match of part.matchAll(matcher)) {
      if (match.index > lastIndex) {
        container.append(document.createTextNode(part.slice(lastIndex, match.index)));
      }
      const boldPart = document.createElement("strong");
      boldPart.textContent = match[0];
      container.append(boldPart);
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < part.length) {
      container.append(document.createTextNode(part.slice(lastIndex)));
    }
  });
}

revealButton.addEventListener("click", () => {
  if (!answerVisible) {
    const card = cards[visibleCards[currentPosition]];
    cardLabel.textContent = "MEANING";
    termElement.replaceChildren();
    const meaningLabel = document.createElement("strong");
    meaningLabel.textContent = card.meaning;
    termElement.append(meaningLabel);
    const examples = document.createElement("span");
    examples.style.display = "block";
    examples.style.marginTop = "18px";
    examples.style.fontSize = "clamp(16px, 3vw, 22px)";
    examples.style.color = "#dce7d8";
    appendBoldExamples(examples, card.examples, card.term);
    termElement.append(examples);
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
