const ions = [
  { name: "Ammonium", formula: "NH₄⁺", charge: "+1" },
  { name: "Acetate", formula: "C₂H₃O₂⁻", alternatives: ["CH₃COO⁻"], charge: "-1" },
  { name: "Hypochlorite", formula: "ClO⁻", charge: "-1" },
  { name: "Chlorite", formula: "ClO₂⁻", charge: "-1" },
  { name: "Chlorate", formula: "ClO₃⁻", charge: "-1" },
  { name: "Perchlorate", formula: "ClO₄⁻", charge: "-1" },
  { name: "Hydroxide", formula: "OH⁻", charge: "-1" },
  { name: "Cyanide", formula: "CN⁻", charge: "-1" },
  { name: "Nitrite", formula: "NO₂⁻", charge: "-1" },
  { name: "Nitrate", formula: "NO₃⁻", charge: "-1" },
  { name: "Permanganate", formula: "MnO₄⁻", charge: "-1" },
  { name: "Hydrogen carbonate", formula: "HCO₃⁻", alternatives: ["Bicarbonate"], charge: "-1" },
  { name: "Carbonate", formula: "CO₃²⁻", charge: "-2" },
  { name: "Chromate", formula: "CrO₄²⁻", charge: "-2" },
  { name: "Sulfite", formula: "SO₃²⁻", charge: "-2" },
  { name: "Dichromate", formula: "Cr₂O₇²⁻", charge: "-2" },
  { name: "Sulfate", formula: "SO₄²⁻", charge: "-2" },
  { name: "Oxalate", formula: "C₂O₄²⁻", charge: "-2" },
  { name: "Phosphate", formula: "PO₄³⁻", charge: "-3" },
  { name: "Phosphite", formula: "PO₃³⁻", charge: "-3" }
];

let currentPosition = 0;
let visibleCards = ions.map((_, index) => index);
let answerVisible = false;
let frontMode = "formula";

const questionElement = document.querySelector("#question");
const countElement = document.querySelector("#card-count");
const frontLabel = document.querySelector("#front-label");
const revealButton = document.querySelector("#reveal-button");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");

function formulaText(ion) {
  return ion.alternatives && ion.alternatives[0]?.includes("O")
    ? `${ion.formula} or ${ion.alternatives[0]}`
    : ion.formula;
}

function renderCard() {
  const ion = ions[visibleCards[currentPosition]];
  answerVisible = false;
  const names = ion.name === "Hydrogen carbonate"
    ? "Hydrogen carbonate or Bicarbonate"
    : ion.name;

  if (frontMode === "formula") {
    frontLabel.textContent = "FORMULA";
    questionElement.textContent = formulaText(ion);
  } else {
    frontLabel.textContent = "NAME";
    questionElement.textContent = names;
  }

  countElement.textContent = `Ion ${currentPosition + 1} of ${visibleCards.length}`;
  revealButton.textContent = "Show the answer";
  const progress = ((currentPosition + 1) / visibleCards.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuemax", String(visibleCards.length));
  progressTrack.setAttribute("aria-valuenow", String(currentPosition + 1));
}

document.querySelectorAll('input[name="front-mode"]').forEach((radio) => {
  radio.addEventListener("change", (event) => {
    frontMode = event.target.value;
    renderCard();
  });
});

revealButton.addEventListener("click", () => {
  if (!answerVisible) {
    const ion = ions[visibleCards[currentPosition]];
    const names = ion.name === "Hydrogen carbonate"
      ? "Hydrogen carbonate or Bicarbonate"
      : ion.name;
    questionElement.textContent = frontMode === "formula"
      ? names
      : (ion.alternatives && ion.alternatives[0]?.includes("O")
        ? `${ion.formula} or ${ion.alternatives[0]}`
        : ion.formula);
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
