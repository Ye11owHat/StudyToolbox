const setupPanel = document.querySelector("#setup-panel");
const practicePanel = document.querySelector("#practice-panel");
const termCountInput = document.querySelector("#term-count");
const operationInput = document.querySelector("#operation");
const minimumInput = document.querySelector("#minimum");
const maximumInput = document.querySelector("#maximum");
const setupError = document.querySelector("#setup-error");
const startButton = document.querySelector("#start-button");
const stopButton = document.querySelector("#stop-button");
const questionElement = document.querySelector("#question");
const answerInput = document.querySelector("#answer");
const scoreElement = document.querySelector("#score");

let correctAnswer = null;
let correctCount = 0;

function randomInteger(minimum, maximum) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function createProblem() {
  const termCount = Number(termCountInput.value);
  const operation = operationInput.value;
  const minimum = Number(minimumInput.value);
  const maximum = Number(maximumInput.value);
  let terms = [];

  if (operation === "/") {
    terms = [randomInteger(Math.max(minimum, 1), maximum)];
    let result = terms[0];
    for (let index = 1; index < termCount; index += 1) {
      const factors = [];
      for (let divisor = 1; divisor <= result; divisor += 1) {
        if (divisor >= minimum && divisor <= maximum && result % divisor === 0) {
          factors.push(divisor);
        }
      }
      const divisor = factors.length
        ? factors[randomInteger(0, factors.length - 1)]
        : 1;
      terms.push(divisor);
      result /= divisor;
    }
    correctAnswer = result;
    return terms.join(" ÷ ");
  }

  terms = Array.from({ length: termCount }, () => randomInteger(minimum, maximum));

  if (operation === "-") {
    correctAnswer = terms[0];
  } else if (operation === "*") {
    correctAnswer = 1;
  } else {
    correctAnswer = 0;
  }

  if (operation === "+") {
    correctAnswer = terms.reduce((sum, term) => sum + term, 0);
  } else if (operation === "-") {
    correctAnswer = terms[0];
    for (let index = 1; index < terms.length; index += 1) {
      correctAnswer -= terms[index];
    }
  } else if (operation === "*") {
    correctAnswer = terms.reduce((product, term) => product * term, 1);
  }

  const symbol = operation === "*" ? "×" : operation;
  return terms.join(` ${symbol} `);
}

function showNextProblem() {
  questionElement.textContent = createProblem();
  answerInput.value = "";
  answerInput.focus();
}

startButton.addEventListener("click", () => {
  const minimum = Number(minimumInput.value);
  const maximum = Number(maximumInput.value);

  if (!Number.isInteger(minimum) || !Number.isInteger(maximum) || minimum < 0 || maximum < 1 || minimum >= maximum) {
    setupError.textContent = "Minimum must be lower than maximum.";
    setupError.hidden = false;
    return;
  }

  setupError.hidden = true;
  correctCount = 0;
  scoreElement.textContent = "0 correct";
  setupPanel.hidden = true;
  practicePanel.hidden = false;
  showNextProblem();
});

stopButton.addEventListener("click", () => {
  practicePanel.hidden = true;
  setupPanel.hidden = false;
});

answerInput.addEventListener("input", () => {
  if (answerInput.value.trim() === "") return;

  const typedAnswer = Number(answerInput.value);
  if (Number.isFinite(typedAnswer) && typedAnswer === correctAnswer) {
    correctCount += 1;
    scoreElement.textContent = `${correctCount} correct`;
    showNextProblem();
  }
});
