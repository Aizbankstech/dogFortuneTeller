// Dog Personality Quiz — Part 2 (CSTP 1106)
// Behaviour from Homework2_Instructions.html only.
// RESULTS_MAP comes from constants.js, which is loaded before this file.

// The user's answers, one per question: { one: 'blep', two: 'sleepy', ... }
const answers = {};
let quizComplete = false;

// All answer boxes on the page.
const choiceBoxes = document.querySelectorAll('.choice-grid div');

// The "Pick a pup" heading — Restart scrolls back to it.
const firstQuestionHeading = document.querySelector('.question-name');

// The results section added at the bottom of index.html.
const resultSection = document.querySelector('#result');
const resultTitle = document.querySelector('#result-title');
const resultContents = document.querySelector('#result-contents');
const restartButton = document.querySelector('#restart-button');

function updateQuestion(questionId) {
  // Re-draw one question only: the chosen box gets checked.png and a
  // #cfe3ff background; every other box in THAT question gets opacity 0.6.
  // Boxes in other questions are left alone.
  const boxes = document.querySelectorAll(
    '.choice-grid div[data-question-id="' + questionId + '"]'
  );
  const chosenId = answers[questionId];
  boxes.forEach(function (box) {
    const checkbox = box.querySelector('.checkbox');
    if (box.dataset.choiceId === chosenId) {
      box.classList.add('selected');
      box.classList.remove('unselected');
      checkbox.src = 'images/checked.png';
    } else {
      box.classList.add('unselected');
      box.classList.remove('selected');
      checkbox.src = 'images/unchecked.png';
    }
  });
}

function showResult() {
  // Scoring from the instructions: add the id of each chosen answer
  // (from RESULTS_MAP) and divide by 3, then round to the nearest
  // whole number to find the matching result.
  const total =
    RESULTS_MAP[answers.one].id +
    RESULTS_MAP[answers.two].id +
    RESULTS_MAP[answers.three].id;
  const resultId = Math.round(total / 3);

  // Find the result whose id matches the rounded score.
  let resultKey = null;
  for (const key in RESULTS_MAP) {
    if (RESULTS_MAP[key].id === resultId) {
      resultKey = key;
      break;
    }
  }

  const result = RESULTS_MAP[resultKey];
  resultTitle.textContent = result.title;
  resultContents.textContent = result.contents;
  resultSection.classList.remove('hidden');
}

function onChoiceClick(event) {
  // After all 3 questions are answered the quiz is locked:
  // clicking does nothing until Restart is clicked.
  if (quizComplete) {
    return;
  }

  const box = event.currentTarget;
  const questionId = box.dataset.questionId;
  const choiceId = box.dataset.choiceId;

  // Record (or change) this question's answer, then re-draw it.
  answers[questionId] = choiceId;
  updateQuestion(questionId);

  // The quiz is complete once all 3 questions have an answer.
  if (answers.one && answers.two && answers.three) {
    quizComplete = true;
    showResult();
  }
}

function onRestartClick() {
  // Reset every answer to its original appearance.
  for (const key in answers) {
    delete answers[key];
  }
  quizComplete = false;

  choiceBoxes.forEach(function (box) {
    box.classList.remove('selected');
    box.classList.remove('unselected');
    box.querySelector('.checkbox').src = 'images/unchecked.png';
  });

  // Hide the result, make the choices selectable again, and
  // scroll back to "Pick a pup". No page refresh.
  resultSection.classList.add('hidden');
  resultTitle.textContent = '';
  resultContents.textContent = '';
  firstQuestionHeading.scrollIntoView();
}

choiceBoxes.forEach(function (box) {
  box.addEventListener('click', onChoiceClick);
});

restartButton.addEventListener('click', onRestartClick);
