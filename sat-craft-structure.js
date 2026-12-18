const questions = [
  {
    type: "Words in Context",
    difficulty: "Easy",
    passage: "In her analysis of nineteenth-century landscape paintings, art historian Elena Morris argues that the works of several relatively obscure artists deserve greater recognition. Although these painters employed techniques associated with the Romantic movement, Morris contends that their treatment of light and atmosphere was sufficiently distinctive to warrant consideration as a separate artistic development.",
    question: "As used in the text, what does \"distinctive\" most nearly mean?",
    choices: ["Innovative", "Characteristic", "Unusual", "Recognizable"],
    answer: 1
  },
  {
    type: "Words in Context",
    difficulty: "Medium",
    passage: "In the early twentieth century, researchers studying animal navigation generally assumed that migrating birds relied primarily on visual landmarks. Subsequent experiments, however, suggested that certain species could orient themselves even when familiar landmarks were unavailable. These findings challenged the prevailing explanation without necessarily ______ it; researchers continued to investigate the possibility that birds use multiple navigational mechanisms.",
    question: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["corroborating", "superseding", "qualifying", "contradicting"],
    answer: 2
  },
  {
    type: "Words in Context",
    difficulty: "Medium",
    passage: "In examining the economic history of several European cities, historian Laura Bennett cautions against interpreting industrialization as a uniform process. Although manufacturing expanded rapidly in some urban centers, other cities experienced more gradual transformations, shaped by differences in transportation infrastructure and access to capital. Bennett therefore argues that industrialization was considerably more uneven than earlier accounts had suggested.",
    question: "As used in the text, what does \"uneven\" most nearly mean?",
    choices: ["Irregular", "Unjust", "Uncertain", "Incomplete"],
    answer: 0
  },
  {
    type: "Words in Context",
    difficulty: "Medium",
    passage: "Some critics have argued that the recurring references to the sea in the novelist's work are primarily decorative. However, literary scholar James Whitaker suggests that these references are integral to the novels' treatment of memory and historical change. His interpretation is supported by the fact that maritime imagery consistently appears at moments when characters confront the limitations of their recollections.",
    question: "Which choice completes the text with the most logical and precise word or phrase? Whitaker's analysis thus ______ the significance of maritime imagery by connecting it to the novels' broader thematic concerns.",
    choices: ["diminishes", "obscures", "elucidates", "exaggerates"],
    answer: 2
  },
  {
    type: "Text Structure and Purpose",
    difficulty: "Medium",
    passage: "For decades, researchers studying the development of coral reefs focused primarily on the role of water temperature in determining the distribution of coral species. More recent studies, however, have suggested that ocean acidity also influences where certain species can thrive. This additional factor may help explain why some reefs exhibit different patterns of species distribution despite experiencing similar temperatures. Researchers are now investigating how temperature and acidity interact to influence reef ecosystems.",
    question: "Which choice best describes the function of the sentence beginning \"This additional factor\" in the text as a whole?",
    choices: [
      "It introduces an alternative explanation that researchers have definitively established as more important than water temperature.",
      "It explains how the newly identified factor may account for observations that the previously emphasized factor alone cannot fully explain.",
      "It presents evidence that researchers have abandoned their earlier investigations into coral reef temperatures.",
      "It describes a specific experimental procedure used to measure ocean acidity."
    ],
    answer: 1
  },
  {
    type: "Text Structure and Purpose",
    difficulty: "Medium",
    passage: "In the nineteenth century, several European museums began acquiring artifacts from archaeological excavations conducted outside Europe. Initially, these acquisitions were frequently presented as evidence of the museums' ability to preserve objects of historical significance. However, historians have increasingly questioned the circumstances under which many of these artifacts were obtained, particularly when local communities had little influence over excavation or ownership decisions.\n\nThis reassessment has prompted some museums to reconsider the legal and ethical foundations of their collections.",
    question: "Which choice best describes the function of the final sentence in the text as a whole?",
    choices: [
      "It identifies a consequence of the historical reassessment described in the preceding sentences.",
      "It introduces an unrelated debate concerning the financial management of museums.",
      "It provides evidence that all artifacts acquired by European museums were obtained illegally.",
      "It summarizes the original justification museums used to acquire archaeological objects."
    ],
    answer: 0
  },
  {
    type: "Text Structure and Purpose",
    difficulty: "Medium",
    passage: "Linguists have long investigated whether the grammatical structures of a language influence how its speakers perceive spatial relationships. In one experiment, researchers compared speakers of languages that use different systems of spatial description. Participants were asked to arrange objects after briefly viewing their positions. The results indicated that speakers of some languages were more likely than others to organize the objects according to fixed geographic directions rather than relative positions.\n\nThe experiment provides an example of how linguistic differences can be investigated through controlled studies of human behavior.",
    question: "Why does the author include the final sentence?",
    choices: [
      "To suggest that controlled experiments are the only reliable method of studying language.",
      "To explain why speakers of different languages necessarily perceive the world in fundamentally different ways.",
      "To connect the specific experimental findings to a broader research method used to investigate the relationship between language and cognition.",
      "To argue that geographic directions are more important than relative positions in everyday communication."
    ],
    answer: 2
  },
  {
    type: "Cross-Text Connections",
    difficulty: "Hard",
    passage: "Text 1\nSome literary scholars argue that translations should prioritize preserving the original author's stylistic choices, even when doing so produces language that sounds unusual in the target language. They contend that a translation that substantially alters an author's syntax or imagery risks obscuring the distinctive qualities of the original work. From this perspective, some degree of unfamiliarity is an acceptable consequence of remaining faithful to the source text.\n\nText 2\nOther literary scholars argue that translations should prioritize communicating the effects of an original work to readers who do not speak its language. Because linguistic structures and cultural associations rarely correspond perfectly across languages, preserving the precise form of an original passage may sometimes undermine its intended effect. These scholars therefore maintain that translators should occasionally modify stylistic features to preserve the broader experience of reading the original.",
    question: "How would the author of Text 2 most likely respond to the argument presented in Text 1?",
    choices: [
      "By arguing that preserving an author's stylistic choices is never a legitimate objective of translation.",
      "By suggesting that stylistic fidelity may sometimes need to be sacrificed to preserve the intended effect of the original work.",
      "By maintaining that translations should reproduce the original syntax regardless of differences between languages.",
      "By arguing that unfamiliarity in translated works results primarily from inadequate knowledge of the original author's biography."
    ],
    answer: 1
  },
  {
    type: "Cross-Text Connections",
    difficulty: "Hard",
    passage: "Text 1\nSome archaeologists argue that the discovery of artifacts in their original locations is essential to interpreting their historical significance. An object's relationship to nearby structures, other artifacts, and the surrounding landscape can provide information that may be lost when the object is removed. Accordingly, these archaeologists maintain that excavation records should prioritize documenting an artifact's original context.\n\nText 2\nOther archaeologists acknowledge the importance of archaeological context but argue that technological developments have expanded the possibilities for studying artifacts after their removal. Advanced imaging techniques and chemical analyses can reveal information about an object's composition, manufacturing process, and previous uses. Although these methods cannot fully reconstruct every aspect of an artifact's original environment, they can provide evidence that traditional excavation records may not capture.",
    question: "Which statement best describes the relationship between the two texts?",
    choices: [
      "Text 2 disputes the importance of archaeological context by arguing that technological analysis can recover all information lost during excavation.",
      "Text 2 identifies additional methods of archaeological investigation while acknowledging a limitation emphasized by Text 1.",
      "Text 1 emphasizes the chemical composition of artifacts, whereas Text 2 focuses primarily on their geographic distribution.",
      "Text 1 argues that artifacts should never be removed from their original locations, whereas Text 2 argues that excavation records are unnecessary."
    ],
    answer: 1
  },
  {
    type: "Cross-Text Connections",
    difficulty: "Hard",
    passage: "Text 1\nEconomist Daniel Foster argues that improvements in transportation infrastructure can stimulate regional economic development by reducing the cost of moving goods and connecting businesses to larger markets. He maintains that investments in transportation networks are particularly important for economically isolated regions, where limited connectivity can discourage commercial activity. From this perspective, infrastructure development is a significant factor in determining a region's economic prospects.\n\nText 2\nEconomist Rachel Chen agrees that transportation infrastructure can influence regional economic development but argues that its effects depend on the economic conditions already present in a region. She notes that areas with limited access to skilled labor, financial institutions, or established industries may experience relatively modest economic gains even after transportation networks improve. Chen therefore cautions against assuming that infrastructure investment alone will produce substantial economic growth.",
    question: "Which choice best describes a difference between the perspectives presented in the texts?",
    choices: [
      "Foster emphasizes transportation infrastructure as a major contributor to regional economic development, whereas Chen emphasizes the importance of other economic conditions in determining its effects.",
      "Foster argues that transportation infrastructure has no effect on economic development, whereas Chen considers it the primary determinant of regional prosperity.",
      "Foster focuses on the availability of skilled labor, whereas Chen focuses exclusively on the financial costs of transportation projects.",
      "Foster and Chen disagree about whether transportation infrastructure can connect businesses to larger markets."
    ],
    answer: 0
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
  questionMeta.textContent = `${item.type} · ${item.difficulty}`;
  questionElement.textContent = item.question;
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
