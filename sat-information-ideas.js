const questions = [
  {
    type: "Central Ideas and Details",
    difficulty: "Easy",
    passage: "Ecologist Maria Santos and her colleagues studied the effects of artificial light on nocturnal insects in several urban parks. They found that areas illuminated by bright white lights attracted significantly more insects than areas illuminated by dimmer, warmer-colored lights. However, the researchers noted that insect attraction varied considerably among species, suggesting that the effects of artificial lighting may depend partly on the biological characteristics of individual species.",
    question: "Which choice best states the main idea of the passage?",
    choices: [
      "Artificial lighting affects all nocturnal insect species in approximately the same way.",
      "The effects of artificial lighting on nocturnal insects vary according to lighting conditions and species characteristics.",
      "Urban parks illuminated by warmer-colored lights generally contain fewer insect species.",
      "Researchers have determined that artificial lighting is the primary cause of declining insect populations."
    ],
    answer: 1
  },
  {
    type: "Inferences",
    difficulty: "Medium",
    passage: "In the early twentieth century, several architects rejected the elaborate ornamentation associated with earlier architectural styles. Instead, they emphasized functional design and the use of industrial materials such as steel and reinforced concrete. Although critics initially regarded some of these buildings as excessively austere, the architects argued that the buildings' appearance reflected the technological and social conditions of their time.",
    question: "Which inference is best supported by the passage?",
    choices: [
      "The architects believed that traditional architectural materials were unsuitable for modern construction.",
      "The architects regarded decorative elements as less important than the relationship between a building's design and its intended function.",
      "Critics eventually agreed that industrial materials were more aesthetically appealing than traditional materials.",
      "The architects sought to reproduce the architectural styles of earlier historical periods."
    ],
    answer: 1
  },
  {
    type: "Command of Evidence: Textual",
    difficulty: "Medium",
    passage: "Some historians have argued that the expansion of nineteenth-century railways primarily benefited large industrial cities by allowing manufacturers to transport goods more efficiently. However, historian Elena Morris proposes that railway expansion also contributed to the economic development of smaller towns that were not themselves major manufacturing centers. Morris bases her argument partly on evidence that towns situated along newly established railway routes experienced increases in commercial activity, even when they had relatively little industrial production.",
    question: "Which finding, if true, would most directly support Morris's argument?",
    choices: [
      "Large industrial cities experienced substantial increases in factory production following the expansion of railway networks.",
      "Several small towns along newly established railway routes experienced increases in retail businesses and agricultural trade.",
      "Railway construction required substantial financial investments from governments and private companies.",
      "Towns with extensive manufacturing industries generally had larger populations than towns with limited industrial production."
    ],
    answer: 1
  },
  {
    type: "Central Ideas and Details",
    difficulty: "Medium",
    passage: "For decades, researchers studying the evolution of plant species have relied heavily on fossil evidence to reconstruct the historical development of particular plant groups. However, the fossil record is incomplete, and some plant structures are considerably less likely to be preserved than others. Molecular analysis, which allows researchers to compare genetic similarities among living species, has therefore become an increasingly important complementary method. Although molecular evidence cannot independently establish every detail of a species' evolutionary history, it can reveal relationships that fossil evidence alone might not clearly demonstrate.",
    question: "Which choice best describes the main purpose of the passage?",
    choices: [
      "To argue that molecular analysis has made fossil evidence largely unnecessary in evolutionary research.",
      "To explain why researchers increasingly combine molecular analysis with fossil evidence when studying plant evolution.",
      "To demonstrate that genetic similarities among living plants always indicate direct evolutionary relationships.",
      "To describe how the preservation of plant fossils has improved as molecular research has advanced."
    ],
    answer: 1
  },
  {
    type: "Inferences",
    difficulty: "Medium",
    passage: "A research team investigating the restoration of wetlands compared two restoration sites. Both sites received similar amounts of newly planted vegetation, but one site had a greater diversity of native plant species. After several years, researchers found that the more diverse site supported a wider range of insect species. They also observed that some insect species present at the more diverse site were absent from the other site. The researchers cautioned, however, that differences in soil conditions and water availability could also have influenced the results.",
    question: "Which conclusion is best supported by the passage?",
    choices: [
      "Increasing plant diversity may contribute to greater insect diversity in restored wetlands, although other environmental factors may also be involved.",
      "Wetland restoration projects that introduce only one plant species are unlikely to support any insect populations.",
      "Differences in soil conditions have a greater influence on insect diversity than differences in plant diversity.",
      "The presence of additional insect species demonstrates that the more diverse wetland will remain ecologically stable over time."
    ],
    answer: 0
  },
  {
    type: "Command of Evidence: Quantitative",
    difficulty: "Medium",
    passage: "An agricultural researcher investigated whether rotating crops could affect soil nitrogen levels. The researcher compared nitrogen concentrations in fields that had been planted continuously with the same crop and fields that had undergone crop rotation.\n\nAverage soil nitrogen concentration (milligrams per kilogram)\n\nYear | Continuous planting | Crop rotation\n2020 | 42 | 43\n2021 | 38 | 42\n2022 | 35 | 41\n2023 | 33 | 40\n\nThe researcher concludes that crop rotation may help maintain soil nitrogen levels over time.",
    question: "Which choice best describes how the data support the researcher's conclusion?",
    choices: [
      "Nitrogen concentrations increased in fields using crop rotation, whereas concentrations decreased in fields using continuous planting.",
      "Nitrogen concentrations declined in both types of fields, but the decline was substantially smaller in fields using crop rotation.",
      "Fields using crop rotation consistently had approximately twice the nitrogen concentration of fields using continuous planting.",
      "Nitrogen concentrations remained unchanged in fields using crop rotation, while concentrations fluctuated considerably in fields using continuous planting."
    ],
    answer: 1
  },
  {
    type: "Central Ideas and Details",
    difficulty: "Hard",
    passage: "In a study of scientific publishing, researchers examined whether the availability of research data influenced the likelihood that other scientists would reproduce published findings. They discovered that studies accompanied by publicly accessible datasets were more frequently examined by independent researchers than studies whose data were unavailable. However, the researchers found no corresponding evidence that the availability of datasets necessarily increased the proportion of findings successfully reproduced. They suggested that accessible data may facilitate independent evaluation without guaranteeing that subsequent researchers will obtain identical results.",
    question: "Which choice best expresses the central idea of the passage?",
    choices: [
      "Making research data publicly available increases the likelihood that scientific findings will be reproduced successfully.",
      "Scientific findings accompanied by publicly available datasets are generally more reliable than findings based on inaccessible data.",
      "Public access to research data can facilitate independent examination of scientific findings, although it does not necessarily ensure reproducibility.",
      "Independent researchers are less likely to examine scientific findings when the original datasets are publicly accessible."
    ],
    answer: 2
  },
  {
    type: "Command of Evidence: Quantitative",
    difficulty: "Hard",
    passage: "A transportation researcher investigated whether introducing dedicated bus lanes affected average bus travel times. The researcher compared changes in travel times on three routes before and after dedicated lanes were introduced.\n\nAverage bus travel time (minutes)\n\nRoute | Before dedicated lanes | After dedicated lanes\nRoute A | 48 | 39\nRoute B | 36 | 34\nRoute C | 52 | 43",
    question: "Which choice best uses the data to support the researcher's argument that dedicated bus lanes can reduce travel times, although the magnitude of the reduction may vary among routes?",
    choices: [
      "All three routes experienced reductions in average travel time, with Route A and Route C experiencing larger reductions than Route B.",
      "Route B experienced the largest reduction in average travel time because its initial travel time was lower than that of the other routes.",
      "The average travel time across all three routes decreased by approximately 50 percent after dedicated bus lanes were introduced.",
      "Routes A and C had identical travel times before dedicated bus lanes were introduced, suggesting that the lanes affected both routes equally."
    ],
    answer: 0
  },
  {
    type: "Inferences",
    difficulty: "Hard",
    passage: "Literary scholar Daniel Reeves challenges the conventional interpretation of several nineteenth-century novels as straightforward criticisms of industrialization. Reeves observes that although these novels frequently depict the environmental and social consequences of industrial expansion, they also portray technological innovation as a source of economic opportunity and social mobility. He therefore argues that the novels reflect a more complicated response to industrialization than is suggested by interpretations that emphasize only their criticism of industrial society.",
    question: "Which inference is best supported by the passage?",
    choices: [
      "The novels examined by Reeves generally portray industrialization as beneficial despite acknowledging its negative consequences.",
      "Literary interpretations that characterize the novels as entirely opposed to industrialization may overlook aspects of their treatment of technological progress.",
      "Nineteenth-century novelists generally supported industrial expansion because it created opportunities for economic advancement.",
      "The environmental consequences of industrialization were less significant to nineteenth-century novelists than its economic consequences."
    ],
    answer: 1
  },
  {
    type: "Command of Evidence: Textual",
    difficulty: "Hard",
    passage: "Researchers studying the decline of certain coastal bird populations have traditionally emphasized habitat loss as a major contributing factor. However, biologist Lena Foster proposes that changes in the availability of prey may also explain population declines in some regions. Foster notes that several bird populations have decreased in coastal areas where nesting habitats have remained relatively stable. She suggests that changes in marine food webs may have reduced the availability of food during critical breeding periods.",
    question: "Which finding, if true, would most directly support Foster's hypothesis?",
    choices: [
      "Coastal areas experiencing bird population declines have also experienced increases in the development of residential properties.",
      "Bird populations in several regions have remained stable despite substantial reductions in available nesting habitat.",
      "In coastal areas where bird populations have declined despite stable nesting habitats, measurements indicate that the abundance of the birds' primary prey has decreased.",
      "Several coastal bird species have expanded their geographic ranges into areas with different nesting conditions."
    ],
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
    const correctChoice = choicesElement.querySelector(`[data-choice-index="${item.answer}"]`);
    correctChoice.classList.add("correct");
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
