
const questions = [
  {
    text: 'Which tag is a heading?',
    choices: ['h1', 'p', 'div'],
    answer: 0
  },
  {
    text: 'Which language styles a page?',
    choices: ['CSS', 'SQL', 'C++'],
    answer: 0
  },
  {
    text: 'How many days in a week?',
    choices: ['5', '7', '9'],
    answer: 1
  }
];

let index = 0;
let score = 0;
let answered = false;

function render() {
  document.getElementById('question').textContent =
    questions[index].text;

  document.getElementById('feedback').textContent = '';

  const answers = document.getElementById('answers');
  answers.innerHTML = '';

  answered = false;

  questions[index].choices.forEach((choice, i) => {
    const btn = document.createElement('button');

    btn.textContent = choice;

    btn.onclick = function () {
      if (answered) return;

      answered = true;

      if (i === questions[index].answer) {
        score++;
        document.getElementById('feedback').textContent =
          'Correct Answer!';
      } else {
        document.getElementById('feedback').textContent =
          'Incorrect Answer!';
      }

      answers.querySelectorAll('button').forEach(b => {
        b.disabled = true;
      });
    };

    answers.appendChild(btn);
  });
}

document.getElementById('next').onclick = function () {
  if (!answered) {
    document.getElementById('feedback').textContent =
      'Please select an answer!';
    return;
  }

  index++;

  if (index < questions.length) {
    render();
  } else {
    document.getElementById('question').textContent =
      'Quiz Completed!';

    document.getElementById('answers').innerHTML = '';

    document.getElementById('feedback').textContent = '';

    document.getElementById('score').textContent =
      'Your Score: ' + score + ' / 3';

    document.getElementById('next').style.display = 'none';
  }
};

render();
