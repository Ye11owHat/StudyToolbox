const setupPanel = document.querySelector("#setup-panel");
const practicePanel = document.querySelector("#practice-panel");
const termCountInput = document.querySelector("#term-count");
const minimumInput = document.querySelector("#minimum");
const maximumInput = document.querySelector("#maximum");
const advanceModeInput = document.querySelector("#advance-mode");
const customEquationsInput = document.querySelector("#custom-equations");
const nextButton = document.querySelector("#next-button");
const setupError = document.querySelector("#setup-error");
const startButton = document.querySelector("#start-button");
const stopButton = document.querySelector("#stop-button");
const questionElement = document.querySelector("#question");
const answerInput = document.querySelector("#answer");
const scoreElement = document.querySelector("#score");

let correctAnswer = null;
let correctCount = 0;
let answerAccepted = false;
let customProblems = [];

function randomInteger(minimum, maximum) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function parseCustomProblems(text) {
  return text
    .split(/[,\n;]+/)
    .map(expression => expression.trim())
    .filter(Boolean)
    .map(expression => {
      const match = expression.match(/^(\d+(?:\.\d+)?)\s*(?:×|x|\*)\s*(\d+(?:\.\d+)?)$/i)
        || expression.match(/^(\d+(?:\.\d+)?)\s*([+\-÷/])\s*(\d+(?:\.\d+)?)$/);
      if (!match) return null;

      if (match.length === 4) {
        const left = Number(match[1]);
        const right = Number(match[3]);
        const operator = match[2].replace("×", "*").replace("x", "*").replace("÷", "/");
        let answer;
        if (operator === "+") answer = left + right;
        if (operator === "-") answer = left - right;
        if (operator === "*") answer = left * right;
        if (operator === "/") answer = right === 0 ? null : left / right;
        if (answer === null) return null;
        return {
          display: `${left} ${operator === "*" ? "×" : operator === "/" ? "÷" : operator} ${right}`,
          answer
        };
      }

      const left = Number(match[1]);
      const right = Number(match[2]);
      return {
        display: `${left} × ${right}`,
        answer: left * right
      };
    })
    .filter(problem => problem !== null);
}

function createProblem() {
  if (customProblems.length > 0) {
    const problem = customProblems[Math.floor(Math.random() * customProblems.length)];
    correctAnswer = problem.answer;
    return problem.display;
  }

  const termCount = Number(termCountInput.value);
  const selectedOperations = Array.from(document.querySelectorAll('input[name="operation"]:checked'), input => input.value);
  const operation = selectedOperations[Math.floor(Math.random() * selectedOperations.length)];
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
  answerInput.disabled = false;
  nextButton.hidden = true;
  answerAccepted = false;
  answerInput.focus();
}

startButton.addEventListener("click", () => {
  const minimum = Number(minimumInput.value);
  const maximum = Number(maximumInput.value);
  const selectedOperations = document.querySelectorAll('input[name="operation"]:checked');
  const customText = customEquationsInput.value.trim();
  customProblems = customText ? parseCustomProblems(customText) : [];

  if (customText && customProblems.length === 0) {
    setupError.textContent = "Write equations like 3*7, 4*8 or 9+2.";
    setupError.hidden = false;
    return;
  }

  if (customText && customProblems.length !== customText.split(/[,\n;]+/).filter(expression => expression.trim()).length) {
    setupError.textContent = "Check the equations; use formats like 3*7 or 4+8.";
    setupError.hidden = false;
    return;
  }

  if (!customText && selectedOperations.length === 0) {
    setupError.textContent = "Select at least one equation type.";
    setupError.hidden = false;
    return;
  }

  if (!customText && (!Number.isInteger(minimum) || !Number.isInteger(maximum) || minimum < 0 || maximum < 1 || minimum >= maximum)) {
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

nextButton.addEventListener("click", showNextProblem);

answerInput.addEventListener("input", () => {
  if (answerInput.value.trim() === "" || answerAccepted) return;

  const typedAnswer = Number(answerInput.value);
  if (Number.isFinite(typedAnswer) && typedAnswer === correctAnswer) {
    answerAccepted = true;
    correctCount += 1;
    scoreElement.textContent = `${correctCount} correct`;
    if (advanceModeInput.value === "automatic") {
      showNextProblem();
    } else {
      answerInput.disabled = true;
      nextButton.hidden = false;
      nextButton.focus();
    }
  }
});
