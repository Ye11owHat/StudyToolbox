const cards = [
  { term: "Acer / Acr", meaning: "Sharp, bitter", examples: "Acerbic, acrid" },
  { term: "Alt", meaning: "High, deep", examples: "Altitude, exalt" },
  { term: "Am", meaning: "Love", examples: "Amorous, amiable" },
  { term: "Anim", meaning: "Life, spirit, mind", examples: "Animate, unanimous" },
  { term: "Ann / Enn", meaning: "Year", examples: "Annual, perennial" },
  { term: "Apt", meaning: "Fit, suitable", examples: "Adapt, aptitude" },
  { term: "Arm", meaning: "Weapon", examples: "Armament, disarm" },
  { term: "Art", meaning: "Skill, craft", examples: "Artisan, artificial" },
  { term: "Bell", meaning: "War", examples: "Belligerent, bellicose" },
  { term: "Brev", meaning: "Short", examples: "Brief, brevity" },
  { term: "Cad / Cas", meaning: "Fall", examples: "Cadence, casualty" },
  { term: "Cal", meaning: "Heat", examples: "Calorie, caloric" },
  { term: "Cand", meaning: "White, shining", examples: "Candid, incandescent" },
  { term: "Carn", meaning: "Flesh, meat", examples: "Carnal, carnivore" },
  { term: "Caus", meaning: "Cause, reason", examples: "Causation, causal" },
  { term: "Celer", meaning: "Swift", examples: "Accelerate, celerity" },
  { term: "Cern / Cert", meaning: "Decide, distinguish", examples: "Certain, discern" },
  { term: "Cid / Cis", meaning: "Cut, kill", examples: "Incision, homicide" },
  { term: "Civ", meaning: "Citizen", examples: "Civil, civilization" },
  { term: "Clam / Claim", meaning: "Cry out, declare", examples: "Exclaim, proclaim" },
  { term: "Clar", meaning: "Clear, bright", examples: "Clarify, clarity" },
  { term: "Clin", meaning: "Lean, bend", examples: "Incline, recline" },
  { term: "Cogn", meaning: "Know", examples: "Cognition, recognize" },
  { term: "Corp", meaning: "Body", examples: "Corporation, corpse" },
  { term: "Cosm", meaning: "Order, universe", examples: "Cosmos, cosmic" },
  { term: "Cruc", meaning: "Cross", examples: "Crucial, crucifix" },
  { term: "Cult", meaning: "Grow, cultivate", examples: "Culture, cultivate" },
  { term: "Cur", meaning: "Care, concern", examples: "Curious, incurious" },
  { term: "Curr / Curs", meaning: "Run", examples: "Current, cursor" },
  { term: "Deb", meaning: "Owe", examples: "Debit, debt" },
  { term: "Dent", meaning: "Tooth", examples: "Dental, dentist" },
  { term: "Di / Du", meaning: "Two", examples: "Dual, duplicate" },
  { term: "Dorm", meaning: "Sleep", examples: "Dormant, dormitory" },
  { term: "Dur", meaning: "Hard, lasting", examples: "Durable, duration" },
  { term: "Equ", meaning: "Equal", examples: "Equality, equivalent" },
  { term: "Err", meaning: "Wander, stray", examples: "Error, erratic" },
  { term: "Ev", meaning: "Age, lifetime", examples: "Medieval, longevity" },
  { term: "Fabul", meaning: "Story", examples: "Fable, fabulous" },
  { term: "Fall / Fals", meaning: "Deceive, mistaken", examples: "False, fallacy" },
  { term: "Fam", meaning: "Reputation", examples: "Fame, infamous" },
  { term: "Fess", meaning: "Admit, acknowledge", examples: "Confess, confession" },
  { term: "Fin", meaning: "End, limit", examples: "Final, infinite" },
  { term: "Flagr", meaning: "Burn", examples: "Flagrant, conflagration" },
  { term: "Flor", meaning: "Flower", examples: "Floral, flourish" },
  { term: "Flu / Flux", meaning: "Flow", examples: "Fluid, influence" },
  { term: "Fund", meaning: "Bottom, foundation", examples: "Fundamental, profound" },
  { term: "Fusc", meaning: "Dark", examples: "Obfuscate, fusco" },
  { term: "Grat", meaning: "Thank, pleasing", examples: "Gratitude, gratify" },
  { term: "Grav", meaning: "Heavy, serious", examples: "Gravity, grave" },
  { term: "Hab / Hib", meaning: "Have, hold", examples: "Habit, inhabit" },
  { term: "Her / Hes", meaning: "Stick, cling", examples: "Adhesive, cohere" },
  { term: "Hosp", meaning: "Guest, host", examples: "Hospital, hospitality" },
  { term: "Hum", meaning: "Earth, ground", examples: "Humble, humus" },
  { term: "Ign", meaning: "Fire", examples: "Ignite, ignition" },
  { term: "Insul", meaning: "Island", examples: "Insular, peninsula" },
  { term: "Integr", meaning: "Whole, untouched", examples: "Integrity, integrate" },
  { term: "Itin", meaning: "Journey", examples: "Itinerary, itinerant" },
  { term: "Labor", meaning: "Work", examples: "Labor, elaborate" },
  { term: "Laps", meaning: "Slip, fall", examples: "Collapse, elapse" },
  { term: "Lat", meaning: "Carry, bear", examples: "Translate, relation" },
  { term: "Liber", meaning: "Free", examples: "Liberty, liberate" },
  { term: "Liter", meaning: "Letter", examples: "Literal, literature" },
  { term: "Long", meaning: "Long", examples: "Longitude, prolong" },
  { term: "Loqu / Locut", meaning: "Speak", examples: "Loquacious, interlocutor" },
  { term: "Lustr", meaning: "Purify, illuminate", examples: "Illustrate, lustration" },
  { term: "Mand", meaning: "Order, entrust", examples: "Mandate, command" },
  { term: "Medi", meaning: "Middle", examples: "Median, medieval" },
  { term: "Min", meaning: "Small, less", examples: "Minimum, diminish" },
  { term: "Mir", meaning: "Wonder, look", examples: "Miracle, admire" },
  { term: "Mis / Mit", meaning: "Send", examples: "Mission, missile" },
  { term: "Mon", meaning: "Warn, advise", examples: "Monitor, admonish" },
  { term: "Mor", meaning: "Custom, manner", examples: "Moral, morality" },
  { term: "Neg", meaning: "Deny", examples: "Negate, negative" },
  { term: "Noc", meaning: "Harm", examples: "Innocent, innocuous" },
  { term: "Numer", meaning: "Number", examples: "Numeral, innumerable" },
  { term: "Oper", meaning: "Work", examples: "Operate, cooperation" },
  { term: "Or / Orat", meaning: "Speak, pray", examples: "Oration, oral" },
  { term: "Orn", meaning: "Decorate", examples: "Ornament, adorn" },
  { term: "Par", meaning: "Equal", examples: "Parity, compare" },
  { term: "Par / Part", meaning: "Give birth, produce", examples: "Parent, parturition" },
  { term: "Patr", meaning: "Father", examples: "Patriarch, paternal" },
  { term: "Pell / Puls", meaning: "Drive, push", examples: "Compel, repulse" },
  { term: "Pet / Petit", meaning: "Seek, aim", examples: "Petition, compete" },
  { term: "Plen", meaning: "Full", examples: "Plenty, plenitude" },
  { term: "Plic / Plicat", meaning: "Fold", examples: "Complicate, application" },
  { term: "Plor", meaning: "Cry, weep", examples: "Imploring, deplore" },
  { term: "Plu", meaning: "More", examples: "Plural, surplus" },
  { term: "Popul", meaning: "People", examples: "Population, popular" },
  { term: "Prehend / Pris", meaning: "Seize, grasp", examples: "Comprehend, prison" },
  { term: "Prob", meaning: "Test, prove", examples: "Probable, probe" },
  { term: "Quer / Quis", meaning: "Seek, ask", examples: "Query, inquisitive" },
  { term: "Quiet", meaning: "Rest, calm", examples: "Quiet, tranquil" },
  { term: "Reg / Rect", meaning: "Rule, guide", examples: "Regulate, rectify" },
  { term: "Rid / Ris", meaning: "Laugh", examples: "Ridicule, derision" },
  { term: "Rog", meaning: "Ask", examples: "Interrogate, prerogative" },
  { term: "Rot", meaning: "Wheel", examples: "Rotate, rotation" },
  { term: "Salv", meaning: "Save, safe", examples: "Salvage, salvation" },
  { term: "San", meaning: "Healthy", examples: "Sanitary, sanitation" },
  { term: "Satis", meaning: "Enough", examples: "Satisfy, satisfactory" },
  { term: "Sol", meaning: "Alone", examples: "Solitary, solitude" },
  { term: "Sol", meaning: "Sun", examples: "Solar, solstice" },
  { term: "Son", meaning: "Sound", examples: "Sonic, consonant" },
  { term: "Sort", meaning: "Lot, kind", examples: "Sort, assorted" },
  { term: "Statu / Stat", meaning: "Stand, establish", examples: "Status, establish" },
  { term: "Tac", meaning: "Silent", examples: "Tacit, taciturn" },
  { term: "Ten / Tain", meaning: "Hold", examples: "Retain, contain" },
  { term: "Termin", meaning: "Boundary, end", examples: "Terminate, terminology" },
  { term: "Tog", meaning: "Cover", examples: "Togate, toga" },
  { term: "Tort", meaning: "Twist", examples: "Torture, contort" },
  { term: "Urb", meaning: "City", examples: "Urban, suburb" },
  { term: "Ut / Us", meaning: "Use", examples: "Utility, utilize" },
  { term: "Val", meaning: "Worth, strength", examples: "Value, valid" },
  { term: "Ven", meaning: "Come", examples: "Convene, intervene" },
  { term: "Vert / Vers", meaning: "Turn", examples: "Convert, reverse" },
  { term: "Via", meaning: "Road, way", examples: "Viaduct, deviation" },
  { term: "Viv / Vit", meaning: "Live, life", examples: "Vivid, vitality" },
  { term: "Vol", meaning: "Wish, will", examples: "Voluntary, benevolent" },
  { term: "Volv / Volut", meaning: "Roll, turn", examples: "Revolve, evolution" }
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
  setLabel.textContent = `${visibleCards.length} Latin roots 2 flashcards`;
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
