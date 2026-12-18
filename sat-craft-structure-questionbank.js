const questions = [
  {
    id: "22a41819",
    type: "Words in Context",
    difficulty: "Hard",
    passage: "Rejecting the premise that the literary magazine Ebony and Topaz (1927) should present a unified vision of Black American identity, editor Charles S. Johnson fostered his contributors' diverse perspectives by promoting their authorial autonomy. Johnson's self-effacement diverged from the editorial stances of W.E.B. Du Bois and Alain Locke, whose decisions for their publications were more ______.",
    question: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["proficient", "dogmatic", "ambiguous", "unpretentious"],
    answer: 1,
    rationale: "Dogmatic means strongly attached to established beliefs or principles. Because Du Bois and Locke prioritized a unified vision over diverse perspectives, their editorial decisions are reasonably described as dogmatic."
  },
  {
    id: "5e57efec",
    type: "Words in Context",
    difficulty: "Hard",
    passage: "Economist Marco Castillo and colleagues showed that nuisance costs—the time and effort people must spend to make donations—reduce charitable giving. Charities can compensate donors for nuisance costs, but those costs, though variable, are largely ______ donation size, so charities that compensate donors will likely favor attracting a few large donors over many small donors.",
    question: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["supplemental to", "predictive of", "independent of", "subsumed in"],
    answer: 2,
    rationale: "Nuisance costs can be similar regardless of donation size. If the charities compensate them, large and small donations may both involve comparable costs, which makes nuisance costs largely independent of donation size."
  },
  {
    id: "6c086e70",
    type: "Words in Context",
    difficulty: "Hard",
    passage: "Businesses typically try to promote themselves, but research by Michael Luca, Abhishek Nagaraj, and Gauri Subramani suggests that some do not ______ their marketing. The researchers found that restaurants listed on a popular review website had average revenue increases of 5 percent, but 33 percent of the restaurants studied never listed on the site.",
    question: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["adorn", "optimize", "endorse", "counteract"],
    answer: 1,
    rationale: "Optimize means make the most effective use of available opportunities. Businesses that fail to use a free, effective listing tool are not fully optimizing their marketing."
  },
  {
    id: "105ea6de",
    type: "Cross-Text Connections",
    difficulty: "Hard",
    passage: "Text 1: Growth in nanohybrid materials has outpaced research into their environmental risks. Risk evaluations based on their constituent materials are unreliable because conjugation may change properties and turn innocuous materials into a harmful nanohybrid.\n\nText 2: Nanohybrid conjugation does not always increase toxicity. A silicon dioxide-zinc oxide nanohybrid preserved zinc oxide's optical transparency while mitigating its ability to damage DNA.",
    question: "Based on the texts, how would the author of Text 2 respond to the assertion in Text 1?",
    choices: [
      "Concur that the risk should be evaluated but emphasize that benefits outweigh it.",
      "Argue that the situation may not be representative but concede that conjugation effects are harder to predict than expected.",
      "Deny that the circumstance is likely but acknowledge that many aspects of conjugation remain poorly understood.",
      "Agree that enhanced toxicity is a cause for concern but point out that conjugation does not inevitably produce that result."
    ],
    answer: 3,
    rationale: "Text 2 acknowledges that enhanced toxicity deserves attention but shows an example where conjugation reduces harm. It therefore agrees that the concern is possible while emphasizing that effects vary by case."
  },
  {
    id: "d1234a32",
    type: "Text Structure and Purpose",
    difficulty: "Hard",
    passage: "In 1965, Dudley Randall founded Broadside Press and published poems on individual sheets of paper. Because these broadsides became associated with the innovative aesthetics of the Black Arts Movement, Randall's format may seem pioneering. In fact, broadside poetry had also flourished in seventeenth-century London.",
    question: "Which choice best describes the function of the underlined portion in the text as a whole?",
    choices: [
      "It provides context for Randall's decision to publish Black poets as broadsides.",
      "It explains why Randall's broadsides were important to the Black Arts Movement.",
      "It identifies a reason for a possible misconception about Randall's publication format.",
      "It undermines the argument that Randall's publishing method was largely novel."
    ],
    answer: 2,
    rationale: "The association with the innovative Black Arts Movement may make Randall's format seem new, but the later historical evidence corrects that possible misconception. The underlined portion identifies the reason the misconception could arise."
  },
  {
    id: "d4732483",
    type: "Text Structure and Purpose",
    difficulty: "Hard",
    passage: "Studying late nineteenth- and early twentieth-century artifacts from an agricultural and domestic site in Texas, archaeologist Ayana O. Flewellen found that Black women employed as farm workers used hook-and-eye closures to achieve a fashionable silhouette while using less restrictive clothing than corsets. She argues that this practice balanced contemporary ideals of femininity with the demands of farmwork.",
    question: "Which choice best states the main purpose of the text?",
    choices: [
      "Describe an unexpected discovery about how rapidly fashions changed.",
      "Discuss research into how workers used fashion to resist gender ideals.",
      "Evaluate a scholarly work explaining the impact of urban fashion ideals.",
      "Summarize findings about factors influencing a fashion practice among Black female farmworkers."
    ],
    answer: 3,
    rationale: "The passage summarizes a study and explains the two factors influencing the women's fashion practice: contemporary ideals of femininity and the practical demands of farmwork."
  },
  {
    id: "1917ba9a",
    type: "Cross-Text Connections",
    difficulty: "Hard",
    passage: "Text 1: In protogynous teleost fish, females become males. A model holds that males gain greater reproductive advantage from large size because only large males can defend territories, whereas body size is irrelevant to female reproduction.\n\nText 2: Alexander Goikoetxea and colleagues placed spotty wrasses in two tanks. After removing all males from tank 1, 81 percent of females began changing sex. No females changed sex in tank 2, where males remained.",
    question: "Which choice best explains the different outcomes using the model in Text 1?",
    choices: [
      "Small females could take undefended territories in tank 1, whereas only the largest females could compete in tank 2.",
      "Without larger males, females in tank 1 could defend territory at their current size, while females in tank 2 remained at a size disadvantage.",
      "Removing males eliminated body-size differences in tank 1, while males in tank 2 made those differences relevant.",
      "Females in tank 1 could not reproduce and therefore became male, while females in tank 2 could reproduce and remained female."
    ],
    answer: 1,
    rationale: "Once typically larger males were removed, the females were no longer at a size disadvantage and could potentially gain from becoming male. The larger males remaining in tank 2 meant that changing sex would not provide the same reproductive advantage."
  },
  {
    id: "5f56fdec",
    type: "Text Structure and Purpose",
    difficulty: "Hard",
    passage: "George Marion McClellan's poem “Eternity” asks the ocean to rock the speaker to sleep and carry the speaker far from toil and care. The lapping waves and gentle winds form a soothing lullaby beneath a peaceful sea and sky.",
    question: "Which choice best states the main purpose of the text?",
    choices: [
      "Illustrate increasing intensity in the speaker's desire to escape ongoing hardship.",
      "Contrast the demands of everyday life with the serenity of the ocean.",
      "Convey the speaker's longing for the ocean to impart inner tranquility.",
      "Justify the speaker's reservations about being transported to a quiet destination."
    ],
    answer: 2,
    rationale: "The poem consistently presents the ocean, waves, wind, and sky as sources of peace. Its purpose is to convey the speaker's longing for the ocean to provide inner tranquility."
  },
  {
    id: "a87c3925",
    type: "Cross-Text Connections",
    difficulty: "Hard",
    passage: "Text 1: Ishii and O'Mahony used mushroom and seaweed broths to define pure umami. Japanese and US judges closely agreed on a description of the taste.\n\nText 2: Jünger et al. found that soy sauce's flavor is enhanced by proteins, including dipeptides, that contribute both umami and saltiness. Their team created a mix of 50 compounds that recreated soy sauce's flavor.",
    question: "If both research teams knew the findings of both experiments, they would most likely agree with which statement?",
    choices: [
      "People in the United States consume fewer foods containing these dipeptides than people in Japan.",
      "Compounds activating umami and salty receptors generally have higher molecular weight.",
      "Fermentation introduces proteins that increase umami and saltiness.",
      "The 2007 broths likely did not contain substantial amounts of the dipeptides important in the 2022 experiment."
    ],
    answer: 3,
    rationale: "The 2007 broths were mushroom and seaweed broths, not soy sauce. The key dipeptides described in 2022 were identified as important to soy sauce's umami and saltiness, so the 2007 broths likely lacked substantial amounts of them."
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
