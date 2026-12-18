const questions = [
  {
    id: "eeb02aec",
    type: "Transitions",
    difficulty: "Hard",
    passage: "In quantum physics, Karen Barad's theory of agential realism—which emphasizes the entanglement, or “intra-action,” of human and nonhuman actors—is a foundational rebuke to the dualistic subject-object divide that has undergirded scientific epistemology for centuries. ______ Barad's theory presents a paradigmatic shift in the scientific understanding of reality and the quantum world.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["That said,", "As such,", "By contrast,", "For example,"],
    answer: 1,
    rationale: "As such logically shows that the paradigmatic shift follows from Barad's theory serving as a foundational rebuke to traditional scientific epistemology."
  },
  {
    id: "e3edc138",
    type: "Transitions",
    difficulty: "Hard",
    passage: "In a heated debate in biogeography, the field is divided between dispersalists and vicariancists. ______ there are those who argue that dispersal is the most crucial determining factor in a species' distribution, and those who insist that vicariance (separation due to geographic barriers) is. Biogeographer Isabel Sanmartín counts herself among neither.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["Furthermore,", "By contrast,", "Similarly,", "That is,"],
    answer: 3,
    rationale: "That is clarifies the terms of the debate introduced in the previous sentence by explaining the two opposing positions."
  },
  {
    id: "ca0042b9",
    type: "Transitions",
    difficulty: "Hard",
    passage: "In the early 1900s, sculptor and collector Gertrude Whitney was one of the foremost champions of avant-garde art, helping many US avant-garde artists gain publicity and exposure. ______ Whitney offered to donate more than 500 avant-garde works to be displayed at a leading New York museum, but the museum said no—so she opened her own, the Whitney Museum of American Art.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["In other words,", "In contrast,", "Granted,", "To this end,"],
    answer: 3,
    rationale: "To this end logically indicates that Whitney's donation offer and museum founding were actions taken to achieve the earlier goal of helping avant-garde artists gain exposure."
  },
  {
    id: "b07a7634",
    type: "Rhetorical Synthesis",
    difficulty: "Hard",
    passage: "Student's Notes:\n• Digital Light Synthesis (DLS) is additive manufacturing that uses light to rapidly cure liquid resin into high-quality 3D objects.\n• UV-light images are projected into a pool of liquid resin, forming the first layer.\n• The partially cured object is raised, leaving a thin dead zone for oxygen and resin to flow through.\n• Additional layers are cured as UV light passes through the dead zone.\n• The completed object is baked in an oven to finish curing.",
    question: "The student wants to describe how DLS cures 3D objects. Which choice most effectively uses relevant information from the notes?",
    choices: [
      "DLS creates a dead zone in which UV light solidifies layer by layer before being baked in an oven.",
      "DLS cures 3D objects by passing through a dead zone, adding layers, then curing the object in an oven.",
      "In DLS, UV light images are projected into liquid resin to cure a 3D object layer by layer; once solidified, the object is baked in an oven.",
      "UV light is projected into layers until the resin solidifies and passes through a dead zone, wherein curing is completed."
    ],
    answer: 2,
    rationale: "The correct sentence accurately describes UV light forming the object in layers and explains that the completed object is baked to complete curing."
  },
  {
    id: "3fa48bf3",
    type: "Rhetorical Synthesis",
    difficulty: "Hard",
    passage: "Student's Notes:\n• Robert Plot described fossilized dinosaur bones in his 1676 book.\n• Plot was reputed to be the first person to discover dinosaur remains.\n• In 1990, archaeologists found a Massospondylus carinatus phalanx in a Lesotho cave.\n• Khoesan and Basotho peoples inhabited the cave beginning around 1100 CE.\n• Julien Benoit suggests these peoples may have found the phalanx centuries before Plot.",
    question: "The student wants to emphasize the significance of the 1990 discovery to Plot's reputation. Which choice most effectively uses relevant information?",
    choices: [
      "Benoit challenged Plot's reputation for being the first person to have discovered M. carinatus remains.",
      "Evidence that Indigenous peoples may have found an M. carinatus phalanx around 1100 CE suggests Plot may not have been the first to discover dinosaur remains.",
      "Benoit found that Indigenous peoples may have brought the fossilized phalanx to the cave around 1100 CE.",
      "More than three centuries after Plot claimed to have found dinosaur bones, archaeologists uncovered evidence that disproved his claims."
    ],
    answer: 1,
    rationale: "This choice connects the 1990 discovery and the possible earlier Indigenous discovery to Plot's reputation as the first discoverer of dinosaur remains."
  },
  {
    id: "8fe4f4ab",
    type: "Rhetorical Synthesis",
    difficulty: "Hard",
    passage: "Student's Notes:\n• The House of Wisdom in Baghdad was founded in the eighth century to preserve world knowledge.\n• Scholars collected ancient and contemporary texts from Greece, India, and elsewhere.\n• They translated writings into Arabic.\n• Writings included works by Aristotle and Aryabhata.\n• Chinese papermaking technology was used to create and share paper copies.",
    question: "The student wants to explain how the House of Wisdom preserved the world's knowledge. Which choice most effectively uses relevant information?",
    choices: [
      "The House of Wisdom brought together knowledge from Greece, India, and China.",
      "Founded in Iraq in the eighth century, the House of Wisdom employed many scholars as translators.",
      "Writings from Aristotle and Aryabhata were preserved at the House of Wisdom.",
      "The House of Wisdom collected writings from different countries and created paper versions in Arabic to be studied and shared."
    ],
    answer: 3,
    rationale: "This choice explains the process of preservation: collecting writings, translating them into Arabic, reproducing them on paper, and making them available for study and sharing."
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
