const questions = [
  {
    id: "707461d8",
    type: "Boundaries",
    difficulty: "Hard",
    passage: "In 2021, Mexican biologist Martha Lydia Macías-Rubalcava led a review of scientific literature related to endophytic fungi (i.e., fungi that live inside a host ______ researching 120 endophytic fungi—produced compounds, she found that their phytotoxicity can make them viable alternatives to chemical herbicides.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["plant). By", "plant), by", "plant) and by", "plant) by"],
    answer: 0,
    rationale: "A period separates the first sentence, ending after “host plant,” from the second sentence beginning “By researching...” The period correctly marks the sentence boundary."
  },
  {
    id: "81f43b85",
    type: "Boundaries",
    difficulty: "Hard",
    passage: "For the past 20 million years, Earth's magnetic poles in the far north and far south have remained roughly where they are today. This has not always been the ______ throughout geologic history, Earth's magnetic poles have swapped places several times through a process called polar wandering.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["case, though", "case, though,", "case; though,", "case, though;"],
    answer: 3,
    rationale: "The comma after “case” separates it from “though,” and the semicolon after “though” marks the boundary between the contrast and the explanation that follows."
  },
  {
    id: "626a1642",
    type: "Boundaries",
    difficulty: "Hard",
    passage: "As a behavioral economist, Katy Milkman recognizes that people sometimes make irrational economic decisions. Milkman's research can address anomalies that neoclassical economic ______ assume that people are consistently rational decision-makers—cannot explain.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["models—which", "models, which", "models which", "models—which—"],
    answer: 0,
    rationale: "The dashes correctly set off “which assume that people are consistently rational decision-makers” as a supplementary element."
  },
  {
    id: "995cdfb9",
    type: "Boundaries",
    difficulty: "Hard",
    passage: "The unconventional literary philosophy with which Fernando Pessoa approached his writing is manifested in the Portuguese poet's “heteronyms,” his term for the dozens of fictional personas in whose voices he authored many of his ______ among these personas was Ricardo Reis, author of classical odes in a Horatian style.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["works and", "works: and", "works;", "works,"],
    answer: 2,
    rationale: "The semicolon joins two closely related main clauses without requiring a coordinating conjunction."
  },
  {
    id: "9127635a",
    type: "Form, Structure, and Sense",
    difficulty: "Hard",
    passage: "Star actress Kiki Omeili, who has appeared in 47 Nollywood films, is pictured in Nigerian portraitist Iké Udé's exhibition Nollywood Portraits. ______ referred to Nollywood—Nigeria's $3 billion film industry—as “Africa's vivid mirror par excellence,” Udé honors its legacy with his vivid classical portraits.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["Udé, has", "Udé has", "Udé", "Udé, having"],
    answer: 3,
    rationale: "“Udé, having referred to Nollywood…” uses a participial phrase describing Udé. The main finite verb remains “honors.”"
  },
  {
    id: "8b017d4e",
    type: "Form, Structure, and Sense",
    difficulty: "Hard",
    passage: "Supported by biochemical analyses of over 2,000 skeletons from the Middle Ages, ______",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: [
      "vegetables and grains were, a 2022 study found, the primary components of early medieval rulers' diets.",
      "early medieval rulers' diets were found, in a 2022 study, to have primarily consisted of vegetables and grains.",
      "the primary components of early medieval rulers' diets were vegetables and grains, according to a 2022 study.",
      "findings from a 2022 study suggested that vegetables and grains were the primary components of early medieval rulers' diets."
    ],
    answer: 3,
    rationale: "The noun phrase “findings from a 2022 study” follows the introductory modifier and becomes the subject. It is the findings, not vegetables or rulers' diets, that are supported by the analyses."
  },
  {
    id: "4c335aea",
    type: "Form, Structure, and Sense",
    difficulty: "Hard",
    passage: "In a recent analysis of lyrical trends in 350,000 songs, researchers cite increases in certain measures, such as the ratio of choruses to verses, as evidence music lyrics are becoming more repetitive. From 1970 to 2020, ______ chorus-to-verse ratios trended similarly, with each genre's data indicating that relative to unique verses, repeated choruses increased.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["rocks and raps", "rock's and rap's", "rocks and rap's", "rock and rap's"],
    answer: 1,
    rationale: "Each genre has its own ratio, so both “rock” and “rap” need singular possessive forms: “rock's and rap's.”"
  },
  {
    id: "37e5c794",
    type: "Form, Structure, and Sense",
    difficulty: "Hard",
    passage: "Despite being cheap, versatile, and easy to produce, ______ they are made from nonrenewable petroleum, and most do not biodegrade in landfills.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: [
      "there are two problems associated with commercial plastics:",
      "two problems are associated with commercial plastics:",
      "commercial plastics two associated problems are that",
      "commercial plastics have two associated problems:"
    ],
    answer: 3,
    rationale: "The subject “commercial plastics” follows the introductory modifier, so the sentence clearly says that plastics are cheap, versatile, and easy to produce and have two problems."
  }
];

let currentPosition = 0;
const selectedAnswers = new Array(questions.length).fill(null);

const testCard = document.querySelector("#test-card");
const passageElement = document.querySelector("#passage");
const questionElement = document.querySelector("#question");
const questionMeta = document.querySelector("#question-meta");
const choicesElement = document.querySelector("#choices");
const nextButton = document.querySelector("#next-button");
const questionCount = document.querySelector("#question-count");
const resultsElement = document.querySelector("#results");
const scoreHeading = document.querySelector("#score-heading");
const scoreSummary = document.querySelector("#score-summary");
const reviewList = document.querySelector("#review-list");
const restartButton = document.querySelector("#restart-button");

function renderQuestion() {
  const item = questions[currentPosition];
  passageElement.textContent = item.passage;
  questionMeta.textContent = `${item.type} · ${item.difficulty} · ${item.id}`;
  questionElement.textContent = item.question;
  questionCount.textContent = `Question ${currentPosition + 1} of ${questions.length}`;
  nextButton.textContent = currentPosition === questions.length - 1 ? "Submit test" : "Next question";
  nextButton.disabled = selectedAnswers[currentPosition] === null;

  choicesElement.replaceChildren(...item.choices.map((choice, index) => {
    const choiceElement = document.createElement("button");
    choiceElement.type = "button";
    choiceElement.className = "sat-choice qb-choice";
    choiceElement.dataset.choiceIndex = String(index);
    if (selectedAnswers[currentPosition] === index) choiceElement.classList.add("selected");
    const letter = document.createElement("span");
    letter.className = "sat-choice-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const text = document.createElement("span");
    text.textContent = choice;
    choiceElement.append(letter, text);
    choiceElement.addEventListener("click", () => selectAnswer(index));
    return choiceElement;
  }));
}

function selectAnswer(index) {
  selectedAnswers[currentPosition] = index;
  choicesElement.querySelectorAll(".qb-choice").forEach((choice, choiceIndex) => {
    choice.classList.toggle("selected", choiceIndex === index);
  });
  nextButton.disabled = false;
}

function showResults() {
  testCard.hidden = true;
  questionCount.textContent = "Test complete";
  resultsElement.hidden = false;
  const correctCount = questions.reduce((count, item, index) =>
    count + (selectedAnswers[index] === item.answer ? 1 : 0), 0);
  const percentage = Math.round((correctCount / questions.length) * 100);
  scoreHeading.textContent = `${correctCount} / ${questions.length} correct`;
  scoreSummary.textContent = `${percentage}% · Review every question and explanation below`;
  reviewList.replaceChildren();

  questions.forEach((item, index) => {
    const isCorrect = selectedAnswers[index] === item.answer;
    const card = document.createElement("article");
    card.className = `qb-review-card ${isCorrect ? "correct-review" : "incorrect-review"}`;
    const number = document.createElement("p");
    number.className = "qb-review-number";
    number.textContent = `Question ${index + 1} · ${item.id}`;
    const questionTitle = document.createElement("h3");
    questionTitle.textContent = item.question;
    const selectedText = document.createElement("p");
    selectedText.className = "qb-review-answer";
    if (selectedAnswers[index] === null) {
      selectedText.innerHTML = "Your answer: <strong class=\"incorrect-answer\">No answer selected</strong>";
    } else {
      const selectedLetter = String.fromCharCode(65 + selectedAnswers[index]);
      selectedText.innerHTML = `Your answer: <strong class="${isCorrect ? "correct-answer" : "incorrect-answer"}">${selectedLetter}. ${item.choices[selectedAnswers[index]]}</strong>`;
    }
    const correctText = document.createElement("p");
    correctText.className = "qb-review-answer";
    const correctLetter = String.fromCharCode(65 + item.answer);
    correctText.innerHTML = `Correct answer: <strong class="correct-answer">${correctLetter}. ${item.choices[item.answer]}</strong>`;
    const rationale = document.createElement("p");
    rationale.className = "qb-rationale";
    rationale.textContent = item.rationale;
    card.append(number, questionTitle, selectedText, correctText, rationale);
    reviewList.append(card);
  });
  resultsElement.scrollIntoView({ behavior: "smooth" });
}

nextButton.addEventListener("click", () => {
  if (selectedAnswers[currentPosition] === null) return;
  if (currentPosition === questions.length - 1) showResults();
  else {
    currentPosition += 1;
    renderQuestion();
  }
});

restartButton.addEventListener("click", () => {
  currentPosition = 0;
  selectedAnswers.fill(null);
  resultsElement.hidden = true;
  testCard.hidden = false;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderQuestion();
