const cards = [
  { type: "Root", term: "Act / Ag", meaning: "Do, drive", examples: "Action, agent, agile" },
  { type: "Root", term: "Aqua", meaning: "Water", examples: "Aquatic, aquarium" },
  { type: "Root", term: "Aud", meaning: "Hear", examples: "Audio, audience, audible" },
  { type: "Root", term: "Bene", meaning: "Good, well", examples: "Benefit, benevolent" },
  { type: "Root", term: "Cap / Capt", meaning: "Take, seize", examples: "Capture, captive" },
  { type: "Root", term: "Cred", meaning: "Believe, trust", examples: "Credible, credit" },
  { type: "Root", term: "Dict", meaning: "Say, speak", examples: "Dictate, predict" },
  { type: "Root", term: "Duc / Duct", meaning: "Lead, guide", examples: "Conduct, educate" },
  { type: "Root", term: "Fac / Fact", meaning: "Make, do", examples: "Factory, manufacture" },
  { type: "Root", term: "Fer", meaning: "Carry, bear", examples: "Transfer, refer" },
  { type: "Root", term: "Fid", meaning: "Faith, trust", examples: "Fidelity, confident" },
  { type: "Root", term: "Flex / Flect", meaning: "Bend", examples: "Flexible, reflect" },
  { type: "Root", term: "Form", meaning: "Shape", examples: "Formation, transform" },
  { type: "Root", term: "Fort", meaning: "Strong", examples: "Fortitude, fortress" },
  { type: "Root", term: "Fract / Frag", meaning: "Break", examples: "Fracture, fragile" },
  { type: "Root", term: "Gen", meaning: "Birth, origin", examples: "Generate, genetics" },
  { type: "Root", term: "Grad / Gress", meaning: "Step, walk", examples: "Progress, graduate" },
  { type: "Root", term: "Ject", meaning: "Throw", examples: "Eject, project" },
  { type: "Root", term: "Jud / Judic", meaning: "Judge", examples: "Judgment, judicial" },
  { type: "Root", term: "Junct / Join", meaning: "Join", examples: "Junction, conjunction" },
  { type: "Root", term: "Leg / Lect", meaning: "Read, choose", examples: "Legible, select" },
  { type: "Root", term: "Loc", meaning: "Place", examples: "Location, relocate" },
  { type: "Root", term: "Luc / Lum", meaning: "Light", examples: "Lucid, illuminate" },
  { type: "Root", term: "Magn", meaning: "Great, large", examples: "Magnify, magnificent" },
  { type: "Root", term: "Manu", meaning: "Hand", examples: "Manual, manufacture" },
  { type: "Root", term: "Mar", meaning: "Sea", examples: "Marine, maritime" },
  { type: "Root", term: "Mater / Matr", meaning: "Mother", examples: "Maternal, maternity" },
  { type: "Root", term: "Memor", meaning: "Remember", examples: "Memory, commemorate" },
  { type: "Root", term: "Mit / Miss", meaning: "Send", examples: "Transmit, mission" },
  { type: "Root", term: "Mort", meaning: "Death", examples: "Mortal, mortality" },
  { type: "Root", term: "Mov / Mot", meaning: "Move", examples: "Motion, movement" },
  { type: "Root", term: "Multi", meaning: "Many", examples: "Multiple, multitude" },
  { type: "Root", term: "Nov", meaning: "New", examples: "Novel, innovate" },
  { type: "Root", term: "Omni", meaning: "All", examples: "Omnipotent, omniscient" },
  { type: "Root", term: "Pac", meaning: "Peace", examples: "Pacify, pacifist" },
  { type: "Root", term: "Pend / Pens", meaning: "Hang, weigh", examples: "Pending, suspension" },
  { type: "Root", term: "Port", meaning: "Carry", examples: "Transport, portable" },
  { type: "Root", term: "Pos / Pon", meaning: "Place, put", examples: "Position, postpone" },
  { type: "Root", term: "Rupt", meaning: "Break", examples: "Interrupt, rupture" },
  { type: "Root", term: "Sci", meaning: "Know", examples: "Science, conscious" },
  { type: "Root", term: "Script / Scrib", meaning: "Write", examples: "Describe, manuscript" },
  { type: "Root", term: "Sect", meaning: "Cut", examples: "Section, dissect" },
  { type: "Root", term: "Sent / Sens", meaning: "Feel", examples: "Sensory, sentiment" },
  { type: "Root", term: "Spec / Spect", meaning: "Look, see", examples: "Inspect, spectator" },
  { type: "Root", term: "Spir", meaning: "Breathe", examples: "Respire, inspire" },
  { type: "Root", term: "Struct", meaning: "Build", examples: "Structure, construct" },
  { type: "Root", term: "Temp", meaning: "Time", examples: "Temporary, contemporary" },
  { type: "Root", term: "Terr", meaning: "Earth, land", examples: "Territory, terrestrial" },
  { type: "Root", term: "Tract", meaning: "Pull, draw", examples: "Attract, extract" },
  { type: "Root", term: "Vac", meaning: "Empty", examples: "Vacant, evacuate" },
  { type: "Root", term: "Ver", meaning: "Truth", examples: "Verify, verdict" },
  { type: "Root", term: "Vid / Vis", meaning: "See", examples: "Vision, visible" },
  { type: "Root", term: "Voc / Vok", meaning: "Call, voice", examples: "Vocal, invoke" },

  { type: "Prefix", term: "Ab-", meaning: "Away from", examples: "Absent" },
  { type: "Prefix", term: "Ad-", meaning: "Toward", examples: "Advance" },
  { type: "Prefix", term: "Ante-", meaning: "Before", examples: "Antecedent" },
  { type: "Prefix", term: "Bi-", meaning: "Two", examples: "Bilingual" },
  { type: "Prefix", term: "Circum-", meaning: "Around", examples: "Circumference" },
  { type: "Prefix", term: "Contra-", meaning: "Against", examples: "Contradict" },
  { type: "Prefix", term: "De-", meaning: "Down, away", examples: "Decline" },
  { type: "Prefix", term: "Dis-", meaning: "Apart, opposite", examples: "Disconnect" },
  { type: "Prefix", term: "Ex-", meaning: "Out", examples: "Extract" },
  { type: "Prefix", term: "Inter-", meaning: "Between", examples: "Interact" },
  { type: "Prefix", term: "Intra-", meaning: "Within", examples: "Intramural" },
  { type: "Prefix", term: "Mal-", meaning: "Bad", examples: "Malfunction" },
  { type: "Prefix", term: "Post-", meaning: "After", examples: "Postwar" },
  { type: "Prefix", term: "Pre-", meaning: "Before", examples: "Predict" },
  { type: "Prefix", term: "Re-", meaning: "Again, back", examples: "Rebuild" },
  { type: "Prefix", term: "Sub-", meaning: "Under", examples: "Submarine" },
  { type: "Prefix", term: "Super-", meaning: "Above", examples: "Superior" },
  { type: "Prefix", term: "Trans-", meaning: "Across", examples: "Transport" },
  { type: "Prefix", term: "Tri-", meaning: "Three", examples: "Triangle" },
  { type: "Prefix", term: "Uni-", meaning: "One", examples: "Unify" },

  { type: "Suffix", term: "-able", meaning: "Capable of", examples: "Adaptable" },
  { type: "Suffix", term: "-al", meaning: "Relating to", examples: "Natural" },
  { type: "Suffix", term: "-ation", meaning: "Process or action", examples: "Creation" },
  { type: "Suffix", term: "-ity", meaning: "State or quality", examples: "Equality" },
  { type: "Suffix", term: "-ment", meaning: "Result or condition", examples: "Movement" },
  { type: "Suffix", term: "-ous", meaning: "Full of", examples: "Famous" },
  { type: "Suffix", term: "-tion", meaning: "Act or process", examples: "Education" },
  { type: "Suffix", term: "-ive", meaning: "Having a tendency", examples: "Active" },
  { type: "Suffix", term: "-ist", meaning: "One who practices", examples: "Artist" },
  { type: "Suffix", term: "-ism", meaning: "Belief or system", examples: "Realism" },
  { type: "Suffix", term: "-or", meaning: "One who does", examples: "Actor" }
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
  cardLabel.textContent = `LATIN ${card.type.toUpperCase()}`;
  termElement.textContent = card.term;
  cardCount.textContent = `Card ${currentPosition + 1} of ${visibleCards.length}`;
  setLabel.textContent = `${visibleCards.length} Latin flashcards`;
  categoryPill.textContent = card.type.toUpperCase();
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
