const cards = [
  { term: "Ab-", meaning: "Away from", examples: "Abduct" },
  { term: "Ad-", meaning: "Toward", examples: "Adhere" },
  { term: "Ante-", meaning: "Before", examples: "Antecedent" },
  { term: "Circum-", meaning: "Around", examples: "Circumvent" },
  { term: "Contra-", meaning: "Against", examples: "Contradict" },
  { term: "De-", meaning: "Down, away", examples: "Deteriorate" },
  { term: "Dis-", meaning: "Apart, opposite", examples: "Disparity" },
  { term: "Ex-", meaning: "Out", examples: "Exclude" },
  { term: "Extra-", meaning: "Beyond", examples: "Extraneous" },
  { term: "In-", meaning: "Not, into", examples: "Inactive" },
  { term: "Inter-", meaning: "Between", examples: "Intervene" },
  { term: "Intra-", meaning: "Within", examples: "Intrinsic" },
  { term: "Ob-", meaning: "Against", examples: "Obstruct" },
  { term: "Per-", meaning: "Through", examples: "Permeate" },
  { term: "Post-", meaning: "After", examples: "Posthumous" },
  { term: "Pre-", meaning: "Before", examples: "Precedent" },
  { term: "Re-", meaning: "Back, again", examples: "Reiterate" },
  { term: "Sub-", meaning: "Under", examples: "Subordinate" },
  { term: "Super-", meaning: "Above", examples: "Superfluous" },
  { term: "Trans-", meaning: "Across", examples: "Transcend" }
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
  cardLabel.textContent = "PREFIX";
  termElement.textContent = card.term;
  cardCount.textContent = `Card ${currentPosition + 1} of ${visibleCards.length}`;
  setLabel.textContent = `${visibleCards.length} prefix flashcards`;
  categoryPill.textContent = "PREFIX";
  revealButton.textContent = "Show the meaning";
  const progress = ((currentPosition + 1) / visibleCards.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuemax", String(visibleCards.length));
  progressTrack.setAttribute("aria-valuenow", String(currentPosition + 1));
}

function appendBoldExamples(container, examples, term) {
  container.append(document.createTextNode("Example words: "));
  const prefix = term.replace(/-$/, "");
  if (!prefix) {
    container.append(document.createTextNode(examples));
    return;
  }

  const matcher = new RegExp(`(${prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig");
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
