const questions = [
  {
    type: "Rhetorical Synthesis",
    passage: "Student's Notes:\n• Urban green spaces include parks, gardens, and tree-lined streets.\n• A 2022 study examined temperatures in neighborhoods with varying amounts of tree cover.\n• Neighborhoods with greater tree cover had lower average summer temperatures.\n• Trees provide shade and release water vapor through transpiration.",
    question: "The student wants to emphasize how trees help reduce urban temperatures. Which choice most effectively uses relevant information from the notes?",
    choices: [
      "Urban green spaces include parks, gardens, and tree-lined streets, which are common features of many cities.",
      "A 2022 study found that neighborhoods with greater tree cover had lower average summer temperatures, partly because trees provide shade and release water vapor.",
      "A 2022 study examined neighborhoods with different amounts of tree cover and considered several environmental factors.",
      "Trees are found in parks and gardens, and they release water vapor through a process known as transpiration."
    ],
    answer: 1
  },
  {
    type: "Transitions",
    passage: "Marine biologists have long studied coral reefs because of their ecological importance. These ecosystems provide habitats for numerous marine species.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["Nevertheless,", "For example,", "Furthermore,", "Instead,"],
    answer: 2
  },
  {
    type: "Rhetorical Synthesis",
    passage: "Student's Notes:\n• The novel Frankenstein was written by Mary Shelley.\n• It was first published anonymously in 1818.\n• A revised edition identifying Shelley as the author was published in 1831.\n• The novel explores ambition, scientific responsibility, and isolation.",
    question: "The student wants to introduce Frankenstein by emphasizing its publication history. Which choice best accomplishes this goal?",
    choices: [
      "Mary Shelley wrote Frankenstein, a novel that explores ambition, scientific responsibility, and isolation.",
      "First published anonymously in 1818, Frankenstein was later released in a revised 1831 edition that identified Mary Shelley as its author.",
      "Frankenstein is a novel by Mary Shelley that explores several complex philosophical themes.",
      "The 1831 edition of Frankenstein included revisions to a novel that had originally been published in 1818."
    ],
    answer: 1
  },
  {
    type: "Transitions",
    passage: "Some researchers argue that handwriting improves memory because it requires students to process information actively.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["Similarly,", "In contrast,", "Consequently,", "For instance,"],
    answer: 1
  },
  {
    type: "Rhetorical Synthesis",
    passage: "Student's Notes:\n• The monarch butterfly migrates between Mexico and the United States and Canada.\n• Some monarch populations travel thousands of kilometers during migration.\n• Milkweed plants are the only plants on which monarch caterpillars feed.\n• Habitat loss has reduced milkweed availability in some regions.",
    question: "The student wants to explain why habitat loss threatens monarch butterfly populations. Which choice best accomplishes this goal?",
    choices: [
      "Monarch butterflies migrate between Mexico, the United States, and Canada, sometimes traveling thousands of kilometers.",
      "Because monarch caterpillars depend exclusively on milkweed for food, habitat loss that reduces milkweed availability can threaten monarch populations.",
      "Milkweed plants grow in several regions of North America and serve as food for monarch caterpillars.",
      "Monarch butterflies are known for their long migrations and distinctive appearance."
    ],
    answer: 1
  },
  {
    type: "Transitions",
    passage: "The printing press transformed the distribution of written information in Europe. Books became less expensive to produce, allowing more people to obtain them.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["As a result,", "In contrast,", "For example,", "Nevertheless,"],
    answer: 0
  },
  {
    type: "Rhetorical Synthesis",
    passage: "Student's Notes:\n• The James Webb Space Telescope launched in December 2021.\n• It observes the universe primarily in infrared wavelengths.\n• Infrared observations allow scientists to study objects obscured by cosmic dust.\n• The telescope has captured images of distant galaxies.",
    question: "The student wants to explain a scientific advantage of the telescope's infrared capabilities. Which choice best accomplishes this goal?",
    choices: [
      "The James Webb Space Telescope launched in December 2021 and has captured images of distant galaxies.",
      "By observing infrared wavelengths, the James Webb Space Telescope can study astronomical objects that might otherwise be obscured by cosmic dust.",
      "The James Webb Space Telescope is designed to observe the universe and has produced detailed images.",
      "The telescope's launch in 2021 represented an important development in astronomical research."
    ],
    answer: 1
  },
  {
    type: "Transitions",
    passage: "The first experiments with solar cells were relatively inefficient and expensive. Over several decades, engineers developed improved materials and manufacturing techniques.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["On the contrary,", "As a consequence,", "For example,", "Meanwhile,"],
    answer: 1
  },
  {
    type: "Rhetorical Synthesis",
    passage: "Student's Notes:\n• The Great Barrier Reef is located off Australia's northeastern coast.\n• It is the world's largest coral reef system.\n• It contains thousands of individual reefs and hundreds of islands.\n• The reef supports a wide variety of marine life.",
    question: "The student wants to emphasize the Great Barrier Reef's exceptional geographic scale. Which choice best accomplishes this goal?",
    choices: [
      "Located off Australia's northeastern coast, the Great Barrier Reef supports a wide variety of marine life.",
      "The Great Barrier Reef is the world's largest coral reef system, encompassing thousands of individual reefs and hundreds of islands.",
      "Australia's northeastern coast is home to the Great Barrier Reef, which consists of many islands.",
      "The Great Barrier Reef contains thousands of reefs and supports numerous marine species."
    ],
    answer: 1
  },
  {
    type: "Transitions",
    passage: "Many ancient civilizations developed systems for recording numerical information. The ancient Egyptians, for example, used a decimal system to represent quantities.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["Similarly,", "By contrast,", "In addition,", "Therefore,"],
    answer: 2
  },
  {
    type: "Rhetorical Synthesis",
    passage: "Student's Notes:\n• The American chestnut was once widespread in eastern North America.\n• A fungal disease called chestnut blight was introduced to North America in the early twentieth century.\n• The disease killed an estimated billions of American chestnut trees.\n• Scientists and conservationists are working to restore the species.",
    question: "The student wants to explain why restoration efforts are necessary. Which choice best accomplishes this goal?",
    choices: [
      "The American chestnut was once widespread throughout eastern North America.",
      "Scientists are working to restore the American chestnut, a tree species that was once common in North America.",
      "Because chestnut blight devastated American chestnut populations, restoration efforts aim to recover a species that was once widespread in eastern North America.",
      "Chestnut blight was introduced to North America in the early twentieth century and affected American chestnut trees."
    ],
    answer: 2
  },
  {
    type: "Transitions",
    passage: "Some volcanic eruptions release large amounts of ash and gases into the atmosphere. These materials can temporarily block or reflect incoming sunlight.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["For instance,", "Consequently,", "Nevertheless,", "Likewise,"],
    answer: 1
  },
  {
    type: "Rhetorical Synthesis",
    passage: "Student's Notes:\n• The first successful transatlantic telegraph cable was completed in 1866.\n• It connected Newfoundland in North America with Ireland in Europe.\n• Before the cable, messages between the continents could take days or weeks to arrive by ship.\n• The cable enabled messages to travel across the Atlantic in minutes.",
    question: "The student wants to highlight how the telegraph cable transformed communication speed. Which choice best accomplishes this goal?",
    choices: [
      "Completed in 1866, the first successful transatlantic telegraph cable connected North America and Europe.",
      "Before the 1866 cable, messages crossing the Atlantic could take days or weeks by ship; the cable reduced that communication time to minutes.",
      "The telegraph cable connected Newfoundland with Ireland, creating an important link between two continents.",
      "The first successful transatlantic telegraph cable was completed after earlier attempts had failed."
    ],
    answer: 1
  },
  {
    type: "Transitions",
    passage: "The novelist Toni Morrison frequently explored the experiences of Black Americans in her fiction. Her novels often examine the effects of historical and social forces on individual lives.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["However,", "In addition,", "Instead,", "As a result,"],
    answer: 1
  },
  {
    type: "Rhetorical Synthesis",
    passage: "Student's Notes:\n• The International Space Station is a research laboratory in low Earth orbit.\n• It is operated through cooperation among multiple national space agencies.\n• Astronauts conduct experiments aboard the station.\n• Research includes biology, physics, and materials science.",
    question: "The student wants to emphasize the ISS's role in international scientific collaboration. Which choice best accomplishes this goal?",
    choices: [
      "The ISS is a research laboratory in low Earth orbit where astronauts conduct experiments in several scientific fields.",
      "Multiple national space agencies cooperate to operate the ISS, an orbital laboratory where astronauts conduct scientific research.",
      "The ISS supports research in biology, physics, and materials science.",
      "Astronauts aboard the ISS conduct experiments while living in low Earth orbit."
    ],
    answer: 1
  },
  {
    type: "Transitions",
    passage: "A growing number of cities are investing in public transportation infrastructure. Expanded transit networks can reduce dependence on private vehicles.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["Similarly,", "For example,", "As a result,", "Nevertheless,"],
    answer: 2
  },
  {
    type: "Rhetorical Synthesis",
    passage: "Student's Notes:\n• The first modern Olympic Games were held in Athens in 1896.\n• The ancient Olympic Games originated in Olympia, Greece.\n• The ancient games were held in honor of Zeus.\n• The modern games were established to revive international athletic competition.",
    question: "The student wants to distinguish the purpose of the modern Olympic Games from that of the ancient games. Which choice best accomplishes this goal?",
    choices: [
      "The ancient Olympic Games originated in Olympia, Greece, and were held in honor of Zeus.",
      "The first modern Olympic Games took place in Athens in 1896, reviving international athletic competition rather than the religious tradition associated with the ancient games.",
      "The modern Olympic Games began in Athens, Greece, in 1896.",
      "Both the ancient and modern Olympic Games have been associated with athletic competition."
    ],
    answer: 1
  },
  {
    type: "Transitions",
    passage: "Some plants reproduce through seeds that are dispersed by wind. These seeds often have lightweight structures that allow them to travel long distances.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["For example,", "In contrast,", "As a result,", "Nevertheless,"],
    answer: 0
  },
  {
    type: "Rhetorical Synthesis",
    passage: "Student's Notes:\n• The first known mechanical clock towers appeared in medieval Europe.\n• Mechanical clocks helped communities coordinate daily activities.\n• Before mechanical clocks became common, people often relied on sundials and other timekeeping methods.\n• Mechanical clocks could measure time independently of sunlight.",
    question: "The student wants to explain an advantage mechanical clocks had over sundials. Which choice best accomplishes this goal?",
    choices: [
      "Mechanical clocks first appeared in medieval Europe and were often installed in towers.",
      "Unlike sundials, which depend on sunlight, mechanical clocks could measure time regardless of weather conditions or the time of day.",
      "Communities used mechanical clocks to coordinate daily activities in medieval Europe.",
      "Before mechanical clocks, people relied on several methods of measuring time, including sundials."
    ],
    answer: 1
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
