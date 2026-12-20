const cards = [
  { term: "Ab", meaning: "Away, from", examples: "Abnormal" },
  { term: "Amic", meaning: "Friendly, loving", examples: "Amiable" },
  { term: "Anim", meaning: "Mind, spirit", examples: "Animus" },
  { term: "Bell", meaning: "War", examples: "Belligerent" },
  { term: "Bene", meaning: "Good, well", examples: "Benevolent" },
  { term: "Cap / Capt", meaning: "Take, seize", examples: "Captivate" },
  { term: "Cede / Ceed", meaning: "Go, yield", examples: "Concede" },
  { term: "Chron", meaning: "Time", examples: "Chronological" },
  { term: "Cogn", meaning: "Know", examples: "Cognizant" },
  { term: "Cred", meaning: "Believe", examples: "Credible" },
  { term: "Dict", meaning: "Speak, say", examples: "Dictate" },
  { term: "Duc / Duct", meaning: "Lead", examples: "Induce" },
  { term: "Equ", meaning: "Equal", examples: "Equitable" },
  { term: "Fac / Fact", meaning: "Make, do", examples: "Facsimile" },
  { term: "Fer", meaning: "Carry, bear", examples: "Transfer" },
  { term: "Fid", meaning: "Trust, faith", examples: "Fidelity" },
  { term: "Fin", meaning: "End, limit", examples: "Finite" },
  { term: "Fract", meaning: "Break", examples: "Fracture" },
  { term: "Gen", meaning: "Birth, origin", examples: "Generate" },
  { term: "Grad / Gress", meaning: "Step, move", examples: "Progress" },
  { term: "Ject", meaning: "Throw", examples: "Eject" },
  { term: "Jud", meaning: "Judge", examples: "Judicial" },
  { term: "Leg / Lect", meaning: "Read, choose", examples: "Legible" },
  { term: "Luc / Lum", meaning: "Light", examples: "Illuminate" },
  { term: "Magn", meaning: "Great, large", examples: "Magnanimous" },
  { term: "Mal", meaning: "Bad, evil", examples: "Malevolent" },
  { term: "Mit / Miss", meaning: "Send", examples: "Dismiss" },
  { term: "Mort", meaning: "Death", examples: "Immortal" },
  { term: "Mov / Mot", meaning: "Move", examples: "Motive" },
  { term: "Pac", meaning: "Peace", examples: "Pacify" },
  { term: "Pend / Pens", meaning: "Hang, weigh", examples: "Suspend" },
  { term: "Phon", meaning: "Sound", examples: "Phonetic" },
  { term: "Port", meaning: "Carry", examples: "Portable" },
  { term: "Pos / Pon", meaning: "Place", examples: "Position" },
  { term: "Prehend", meaning: "Seize, grasp", examples: "Comprehend" },
  { term: "Quer / Quis", meaning: "Ask, seek", examples: "Inquisitive" },
  { term: "Sci", meaning: "Know", examples: "Omniscient" },
  { term: "Scrib / Script", meaning: "Write", examples: "Inscription" },
  { term: "Sent / Sens", meaning: "Feel", examples: "Sentiment" },
  { term: "Spec / Spect", meaning: "See, look", examples: "Speculate" },
  { term: "Spir", meaning: "Breathe", examples: "Inspire" },
  { term: "Struct", meaning: "Build", examples: "Construct" },
  { term: "Tact / Tang", meaning: "Touch", examples: "Tangible" },
  { term: "Ten / Tain", meaning: "Hold", examples: "Retain" },
  { term: "Tract", meaning: "Pull, draw", examples: "Attract" },
  { term: "Ver", meaning: "Truth", examples: "Veracity" },
  { term: "Vert / Vers", meaning: "Turn", examples: "Subvert" },
  { term: "Vid / Vis", meaning: "See", examples: "Visible" },
  { term: "Voc", meaning: "Call, voice", examples: "Advocate" },
  { term: "Vol", meaning: "Wish, will", examples: "Voluntary" }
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
  setLabel.textContent = `${visibleCards.length} SAT Latin root flashcards`;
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
