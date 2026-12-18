const questions = [
  {
    type: "Boundaries",
    passage: "The discovery of the ancient shipwreck provided historians with valuable information about Mediterranean trade _____ its cargo included pottery, coins, and preserved food.",
    choices: ["trade, its", "trade; its", "trade its", "trade: and its"],
    answer: 1
  },
  {
    type: "Form, Structure, and Sense",
    passage: "The collection of rare manuscripts _____ in a climate-controlled room to prevent deterioration.",
    choices: ["are stored", "have been stored", "is stored", "were stored"],
    answer: 2
  },
  {
    type: "Boundaries",
    passage: "The biologist studied three species of frogs _____ the tree frog, the poison dart frog, and the glass frog.",
    choices: ["including:", "including;", "including,", "including—"],
    answer: 2
  },
  {
    type: "Form, Structure, and Sense",
    passage: "By the time the research team arrived at the archaeological site, the excavation crew _____ the upper layers of soil.",
    choices: ["removed", "has removed", "had removed", "will remove"],
    answer: 2
  },
  {
    type: "Boundaries",
    passage: "Although the experiment produced unexpected results _____ the researchers decided to repeat it under more controlled conditions.",
    choices: ["results,", "results;", "results:", "results"],
    answer: 1
  },
  {
    type: "Form, Structure, and Sense",
    passage: "Neither the lead researcher nor the laboratory assistants _____ available to discuss the findings.",
    choices: ["was", "is", "were", "has been"],
    answer: 2
  },
  {
    type: "Boundaries",
    passage: "The museum's newest exhibition features artifacts from several ancient civilizations _____ visitors can examine pottery, sculptures, and tools.",
    choices: ["civilizations, visitors", "civilizations; visitors", "civilizations visitors", "civilizations: visitors"],
    answer: 1
  },
  {
    type: "Form, Structure, and Sense",
    passage: "The committee praised the scientist for her ability to analyze complex data, interpret experimental results, and _____ clear conclusions.",
    choices: ["drawing", "draws", "draw", "to drawing"],
    answer: 2
  },
  {
    type: "Boundaries",
    passage: "The novelist's early works received little attention _____ her later novels became internationally recognized.",
    choices: ["however,", "however;", "however", "however:"],
    answer: 1
  },
  {
    type: "Form, Structure, and Sense",
    passage: "The geological formations in the region are significantly older than _____ found in the neighboring valley.",
    choices: ["those", "that", "it", "this"],
    answer: 0
  },
  {
    type: "Boundaries",
    passage: "The expedition encountered several obstacles _____ severe weather, damaged equipment, and limited supplies.",
    choices: ["obstacles;", "obstacles:", "obstacles,", "obstacles—however"],
    answer: 1
  },
  {
    type: "Form, Structure, and Sense",
    passage: "Having completed the initial analysis, _____ prepared a detailed report of the findings.",
    choices: ["the research team", "the findings were", "a detailed report was", "the data had been"],
    answer: 0
  },
  {
    type: "Boundaries",
    passage: "The artist carefully selected each pigment _____ she wanted the final painting to reflect the colors of the natural landscape.",
    choices: ["pigment,", "pigment;", "pigment because", "pigment:"],
    answer: 2
  },
  {
    type: "Form, Structure, and Sense",
    passage: "Each of the applicants _____ required to submit a portfolio before the deadline.",
    choices: ["are", "were", "is", "have been"],
    answer: 2
  },
  {
    type: "Boundaries",
    passage: "The telescope's primary mirror was designed to collect faint light from distant galaxies _____ its advanced instruments can also analyze the chemical composition of celestial objects.",
    choices: ["galaxies, and", "galaxies; and", "galaxies: and", "galaxies and;"],
    answer: 0
  },
  {
    type: "Form, Structure, and Sense",
    passage: "The professor recommended that every student _____ the primary sources before writing the research paper.",
    choices: ["reviews", "review", "reviewed", "will review"],
    answer: 1
  },
  {
    type: "Boundaries",
    passage: "The ancient city was abandoned centuries ago _____ its architectural remains continue to attract researchers.",
    choices: ["ago, however", "ago however,", "ago; however,", "ago: however"],
    answer: 2
  },
  {
    type: "Form, Structure, and Sense",
    passage: "Unlike the earlier model, which required frequent maintenance, the new machine operates _____ and consumes less energy.",
    choices: ["efficient", "more efficiently", "most efficient", "efficiency"],
    answer: 1
  },
  {
    type: "Boundaries",
    passage: "The historian consulted several sources _____ letters written by soldiers, government records, and contemporary newspaper articles.",
    choices: ["sources;", "sources,", "sources:", "sources—although"],
    answer: 2
  },
  {
    type: "Form, Structure, and Sense",
    passage: "The number of students enrolling in advanced mathematics courses _____ increased substantially over the past decade.",
    choices: ["have", "are", "has", "were"],
    answer: 2
  }
];

let currentPosition = 0;
let visibleQuestions = questions.map((_, index) => index);
let answerVisible = false;

const passageElement = document.querySelector("#passage");
const questionElement = document.querySelector("#question");
const questionMeta = document.querySelector("#question-meta");
const choicesElement = document.querySelector("#choices");
const answerButton = document.querySelector("#answer-button");
const questionCount = document.querySelector("#question-count");

function renderQuestion() {
  const item = questions[visibleQuestions[currentPosition]];
  answerVisible = false;
  passageElement.textContent = item.passage;
  questionMeta.textContent = item.type;
  questionElement.textContent = "Which choice completes the text so that it conforms to the conventions of Standard English?";
  questionCount.textContent = `Question ${currentPosition + 1} of ${visibleQuestions.length}`;
  answerButton.textContent = "Show answer";
  choicesElement.replaceChildren(...item.choices.map((choice, index) => {
    const choiceElement = document.createElement("div");
    choiceElement.className = "sat-choice";
    choiceElement.dataset.choiceIndex = String(index);
    const letter = document.createElement("span");
    letter.className = "sat-choice-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const text = document.createElement("span");
    text.textContent = choice;
    choiceElement.append(letter, text);
    return choiceElement;
  }));
}

answerButton.addEventListener("click", () => {
  if (!answerVisible) {
    const item = questions[visibleQuestions[currentPosition]];
    choicesElement.querySelector(`[data-choice-index="${item.answer}"]`).classList.add("correct");
    answerButton.textContent = "Next question";
    answerVisible = true;
  } else {
    currentPosition = currentPosition === visibleQuestions.length - 1 ? 0 : currentPosition + 1;
    renderQuestion();
  }
});

document.querySelector("#shuffle-button").addEventListener("click", () => {
  for (let index = visibleQuestions.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [visibleQuestions[index], visibleQuestions[swapIndex]] = [visibleQuestions[swapIndex], visibleQuestions[index]];
  }
  currentPosition = 0;
  renderQuestion();
});

renderQuestion();
