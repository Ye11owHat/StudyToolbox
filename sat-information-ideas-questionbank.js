const questions = [
  {
    id: "f1bfbed3",
    type: "Inferences",
    difficulty: "Hard",
    passage: "Marta Coll and colleagues' 2010 Mediterranean Sea biodiversity census reported approximately 17,000 species, nearly double the number reported in Carlo Bianchi and Carla Morri's 2000 census—a difference only partly attributable to the description of new invertebrate species in the interim. The morphological variability of microorganisms is poorly understood compared with that of vertebrates, invertebrates, plants, and algae, creating uncertainty about how to classify microorganisms as species. Researchers' decisions on such matters can therefore be highly consequential. The two censuses reported similar counts of vertebrate, plant, and algal species.",
    question: "Which choice most logically completes the text?",
    choices: [
      "Coll and colleagues reported a much higher number of species largely due to the inclusion of invertebrate species that had not been described at the time of Bianchi and Morri's census.",
      "Some differences observed in microorganisms may have been treated as variations within species by Bianchi and Morri but as indicative of distinct species by Coll and colleagues.",
      "Bianchi and Morri may have been less sensitive to the degree of morphological variation displayed within a typical microorganism species than Coll and colleagues were.",
      "The absence of clarity regarding how to differentiate among microorganism species may have resulted in Coll and colleagues underestimating the number of microorganism species."
    ],
    answer: 1,
    rationale: "The two censuses had similar counts outside microorganisms, and the text explains that microorganism classification is uncertain. It is therefore logical that different researchers treated observed microorganism differences differently: Bianchi and Morri may have grouped variations within species, while Coll and colleagues may have classified them as distinct species."
  },
  {
    id: "6b8a7c74",
    type: "Inferences",
    difficulty: "Hard",
    passage: "One recognized social norm of gift giving is that the time spent obtaining a gift will be viewed as a reflection of the gift's thoughtfulness. Marketing experts Farnoush Reshadi, Julian Givi, and Gopal Das studied gift-card norms. Recipients consider digital gift cards superior to physical gift cards in terms of usability, yet 94.8 percent of participants said it is more socially acceptable to give a physical gift card.",
    question: "Which choice most logically completes the text?",
    choices: [
      "Gift givers likely overestimate the amount of effort required to use digital gift cards and mistakenly assume recipients will view them as less desirable.",
      "Physical gift cards are likely preferred because their tangible nature offers a greater sense of ownership.",
      "Physical gift cards are likely less desirable because they require unnecessary effort to obtain.",
      "Gift givers likely perceive digital gift cards as requiring little effort to obtain and wrongly assume recipients will appreciate them less."
    ],
    answer: 3,
    rationale: "Digital gift cards are easy to obtain, whereas physical cards may require in-person purchase. Under the norm equating effort with thoughtfulness, gift givers may wrongly believe a digital card requires too little effort and is therefore less thoughtful, even though recipients prefer it for usability."
  },
  {
    id: "ce4448b7",
    type: "Inferences",
    difficulty: "Hard",
    passage: "Researchers found that disruptions to an enjoyable experience, such as short advertisements during a television show, often increase viewers' reported enjoyment. Suspecting that disruptions to an unpleasant experience would have the opposite effect, the researchers had participants listen to construction noise for 30 minutes. Some listening sessions were interrupted by short breaks of silence.",
    question: "Which choice most logically completes the text?",
    choices: [
      "Find the disruptions more irritating as time went on.",
      "Rate the listening experience as more negative than those whose listening experience was uninterrupted.",
      "Rate the experience as lasting for less time than it actually lasted.",
      "Perceive the construction noise as growing softer over time."
    ],
    answer: 1,
    rationale: "If interruptions improve an enjoyable experience but are expected to have the opposite effect on an unpleasant experience, the researchers anticipated that interrupted construction noise would seem worse than uninterrupted construction noise."
  },
  {
    id: "a15b3219",
    type: "Command of Evidence",
    difficulty: "Hard",
    passage: "The graph “Municipalities’ Responses to Inquiries about Potential Incentives for Firm” compares responses to inquiries for expansions announced just before an election with inquiries for expansions announced just after an election. In both conditions, about 200 municipalities responded to the inquiry and about 100 offered incentives; more than 1,200 municipalities did not respond.",
    question: "Which choice best describes data from the graph that weaken the team's hypothesis?",
    choices: [
      "A large majority of the municipalities that received an inquiry mentioning plans for an announcement before the next election didn't respond.",
      "The proportion of municipalities that responded or offered incentives didn't substantially differ across the announcement timing conditions.",
      "Only around half the municipalities that responded to inquiries mentioning an announcement before the next election offered incentives.",
      "For an announcement after the election, more than 1,200 didn't respond and only around 100 offered incentives."
    ],
    answer: 1,
    rationale: "The team hypothesized that timing before an election would substantially increase responses and incentives. The graph shows nearly the same proportions in both timing conditions, so it does not support that hypothesis."
  },
  {
    id: "2903668a",
    type: "Command of Evidence",
    difficulty: "Hard",
    passage: "The interiors of many ancient Middle Eastern temples needed to satisfy precise acoustic demands: chants and hymns should be clear, while profound silences should be fully felt. A student claims that temple users knew how materials affected sound and deliberately used this knowledge.",
    question: "Which quotation from a historian would most directly support the student's claim?",
    choices: [
      "Many researchers believe the central chamber had a high ceiling, a feature essential to modern concert-hall acoustics.",
      "The innermost room was likely among the quietest spaces in the temple.",
      "The acoustic environment was best suited for music that avoided ornamentation.",
      "During special occasions, curtains were placed inside the temple to minimize reverberation and confine sound to designated locations."
    ],
    answer: 3,
    rationale: "Curtains are identified as a material deliberately used to reduce reverberation and direct sound. This directly shows knowledge of the acoustic effect of materials and intentional use of that knowledge."
  },
  {
    id: "22e4d633",
    type: "Command of Evidence",
    difficulty: "Hard",
    passage: "LINE transposons remain active in the genomes of some species. In humans, they are important in the hippocampus, a structure supporting complex cognition. A LINE transposon was found in Octopus vulgaris and Octopus bimaculoides, leading researchers to hypothesize that the transposon family is tied to advanced cognition.",
    question: "Which finding, if true, would most directly support the researchers' hypothesis?",
    choices: [
      "The LINE transposon in O. vulgaris and O. bimaculoides is active in an octopus brain structure that functions similarly to the human hippocampus.",
      "The human genome contains multiple LINE transposons primarily active in the hippocampus.",
      "A consistent number of LINE transposon copies is present across most octopus genomes.",
      "Octopuses have smaller brains than humans relative to body size but more transposon families."
    ],
    answer: 0,
    rationale: "Because LINE transposons support complex cognition in the human hippocampus, activity in a functionally similar octopus brain structure would connect the transposon to cognition in octopuses and support a broader link to advanced cognition."
  },
  {
    id: "ed314256",
    type: "Central Ideas and Details",
    difficulty: "Hard",
    passage: "The immersive theater production Sleep No More, first presented in New York City in 2011, transforms a five-story warehouse into a 1930s-era hotel. Audience members wander through the venue and follow actors through simultaneous, interweaving narrative loops, making it impossible to experience the entire production. The play's refusal of narrative coherence depends on spatial fragmentation.",
    question: "What does the text most strongly suggest about Sleep No More's use of its performance space?",
    choices: [
      "The New York location allowed the creators to experiment in ways earlier venues could not.",
      "Audience members are likely disappointed because they cannot see the entire venue.",
      "The production's dependence on a particular performance environment would make exact reproduction in a different space difficult.",
      "An audience member who follows a recommended itinerary will understand the narrative better."
    ],
    answer: 2,
    rationale: "The text connects the production's effect directly to the large, intricate performance space. Since the space is essential to the fragmented experience, reproducing the same production in a different environment would be difficult."
  },
  {
    id: "11a9f635",
    type: "Central Ideas and Details",
    difficulty: "Hard",
    passage: "Paleontologists have found many fossilized specimens of prehistoric human ancestors from the Pleistocene era in the Minatogawa quarry in Japan. To study Earth's earliest multicellular organisms, however, researchers turn to Mistaken Point in Canada, a UNESCO World Heritage Site containing more than 10,000 fossils that document a critical moment in evolutionary history.",
    question: "What does the text indicate about the geological formation at Mistaken Point?",
    choices: [
      "It holds more fossils but from fewer species than Minatogawa.",
      "It has evidence that the earliest humans emerged before the Pleistocene.",
      "Paleontologists consider it the most valuable source about prehistoric life.",
      "It contains specimens from an older time period than those found at Minatogawa."
    ],
    answer: 3,
    rationale: "Mistaken Point contains fossils of Earth's earliest multicellular organisms, while Minatogawa contains later prehistoric human ancestors from the Pleistocene. This indicates that the Mistaken Point specimens are from an older period."
  },
  {
    id: "1a2b29c9",
    type: "Central Ideas and Details",
    difficulty: "Hard",
    passage: "From María Cristina Mena's 1914 short story “The Vine-Leaf”: “It is a saying in the capital of Mexico that Dr. Malsufrido carries more family secrets under his hat than any archbishop. His hat is uncommonly capacious and furry. When he takes it off, the family secrets do not fly out like parrots but remain nicely bottled up beneath a dome of old and highly polished ivory.”",
    question: "How do people in Mexico City most likely regard Dr. Malsufrido?",
    choices: [
      "Many have come to tolerate him despite his disheveled appearance.",
      "Few feel concerned that he will divulge their confidences.",
      "Some dislike how freely he discusses his own family.",
      "Most would be unimpressed by him were it not for his professional expertise."
    ],
    answer: 1,
    rationale: "The saying that Malsufrido keeps family secrets and the comparison to secrets remaining “bottled up” indicate that people do not expect him to reveal their confidences."
  },
  {
    id: "municipal-question",
    type: "Command of Evidence",
    difficulty: "Hard",
    passage: "Municipalities’ Responses to Inquiries about Potential Incentives for Firm\n\nBefore election: no response about 1,250; responded to inquiry about 200; offered incentive about 100.\nAfter election: no response about 1,250; responded to inquiry about 200; offered incentive about 100.\n\nA team hypothesized that municipalities would be much more likely to respond or offer incentives when an expansion could be announced before an election.",
    question: "Which choice best describes data from the graph that weaken the team’s hypothesis?",
    choices: [
      "A large majority of municipalities receiving a before-election inquiry did not respond.",
      "The proportion of municipalities that responded or offered incentives did not substantially differ across timing conditions.",
      "Only around half of the municipalities that responded before the election offered incentives.",
      "For an after-election announcement, more than 1,200 did not respond and around 100 offered incentives."
    ],
    answer: 1,
    rationale: "The graph shows nearly identical responses and incentive offers in the before-election and after-election conditions. A large difference would be needed to support the team's hypothesis, so these data weaken it."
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
  if (currentPosition === questions.length - 1) {
    showResults();
  } else {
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
