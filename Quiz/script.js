const quizData = [
    {
        type: 'mcq',
        question: 'Which HTML tag is used to define an internal style sheet?',
        options:['<script>', '<html>', '<css>', '<style>'],
        answer: '<style>',
    },
    {
        type: 'image',
        question: 'Identify the brand from this blurred logo.',
        imageSrc: 'apple.png',
        options: ['Google', 'Microsoft', 'Apple', 'Amazon'],
        answer: 'Apple',
    },
    {
        type: 'true_false',
        question: 'The Great Wall of China is visible from space with the naked eye.',
        options: ['True', 'False'],
        answer: 'False',
    },
    {
        type: 'code',
        question: 'What will be the output of this JavaScript code?',
        codeSnippet: `console.log(1 + "2" + 3);`,
        options: ['6', '123', '15', 'Error'],
        answer: '123',
    },
    {
        type: 'mcq',
        question: 'Which planet is known as the "Red Planet"?',
        options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
        answer: 'Mars',
    },
    {
        type: 'true_false',
        question: 'CSS stands for "Cascading Style Sheets".',
        options: ['True', 'False'],
        answer: 'True',
    },
    {
        type: 'mcq',
        question: 'In what year was the first iPhone released?',
        options: ['2005', '2007', '2009', '2010'],
        answer: '2007',
    },
    {
        type: 'image',
        question: 'What social media company uses this logo?',
        imageSrc: 'X.png',
        options: ['Facebook', 'Instagram', 'Threads', 'X (Twitter)'],
        answer: 'X (Twitter)'
    }
];

let currentQuestionIndex = 0;
let score = 0;
let lifelineUsed = false;

const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const endScreen = document.getElementById('end-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const lifelineBtn = document.getElementById('lifeline-btn');

const scoreCounter = document.getElementById('score-counter');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const questionContent = document.getElementById('question-content');
const optionsContainer = document.getElementById('options-container');

const finalScoreEl = document.getElementById('final-score');
const finalMessageEl = document.getElementById('final-message');

const switchSlide = (from, to) => {
    if (from) from.classList.remove('active');
    if (to) to.classList.add('active');
};

const updateScoreDisplay = () => {
    scoreCounter.textContent = `Score: ${score}`;
};

const startQuiz = () => {
    currentQuestionIndex = 0;
    score = 0;
    lifelineUsed = false;
    updateScoreDisplay();
    lifelineBtn.disabled = false;
    lifelineBtn.classList.remove('faded');
    switchSlide(startScreen, questionScreen);
    switchSlide(endScreen, null);
    showQuestion();
};

const showQuestion = () => {
    questionContent.innerHTML = '';
    optionsContainer.innerHTML = '';

    const currentQuestion = quizData[currentQuestionIndex];
    
    questionNumber.textContent = `Question ${currentQuestionIndex + 1} / ${quizData.length}`;
    questionText.textContent = currentQuestion.question;

    if (currentQuestion.type === 'image') {
        const img = document.createElement('img');
        img.src = currentQuestion.imageSrc;
        img.alt = 'Quiz related image';
        questionContent.appendChild(img);
    } else if (currentQuestion.type === 'code') {
        const pre = document.createElement('pre');
        const code = document.createElement('code');
        code.textContent = currentQuestion.codeSnippet;
        pre.appendChild(code);
        questionContent.appendChild(pre);
    }
    
    if (currentQuestion.type === 'true_false') {
        optionsContainer.classList.add('true-false');
    } else {
        optionsContainer.classList.remove('true-false');
    }

    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.onclick = () => selectAnswer(button, option);
        optionsContainer.appendChild(button);
    });
};

const selectAnswer = (selectedButton, selectedAnswer) => {
    const currentQuestion = quizData[currentQuestionIndex];
    const correctAnswer = currentQuestion.answer;
    const allOptions = optionsContainer.querySelectorAll('.option-btn');

    allOptions.forEach(btn => btn.disabled = true);

    if (selectedAnswer === correctAnswer) {
        score += 10;
        selectedButton.classList.add('correct');
        updateScoreDisplay();
    } else {
        selectedButton.classList.add('incorrect');
        allOptions.forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }
    
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            showQuestion();
        } else {
            showEndScreen();
        }
    }, 2000);
};

const useLifeline = () => {
    if (lifelineUsed) return;
    
    const currentQuestion = quizData[currentQuestionIndex];
    if(currentQuestion.type !== 'mcq' && currentQuestion.type !== 'image') {
        alert("50:50 Lifeline can only be used for multiple-choice questions!");
        return;
    }

    lifelineUsed = true;
    lifelineBtn.disabled = true;
    lifelineBtn.classList.add('faded');

    const allOptions = Array.from(optionsContainer.querySelectorAll('.option-btn'));
    const correctAnswer = currentQuestion.answer;

    const incorrectOptions = allOptions.filter(btn => btn.textContent !== correctAnswer);
    
    incorrectOptions.sort(() => 0.5 - Math.random());
    incorrectOptions[0].classList.add('faded');
    incorrectOptions[0].disabled = true;
    incorrectOptions[1].classList.add('faded');
    incorrectOptions[1].disabled = true;
};

const showEndScreen = () => {
    switchSlide(questionScreen, endScreen);
    finalScoreEl.textContent = score;
    
    const scorePercentage = (score / (quizData.length * 10)) * 100;
    let message = '';
    if (scorePercentage >= 80) {
        message = 'Quiz Master! 🏆 Outstanding performance!';
    } else if (scorePercentage >= 50) {
        message = 'Great Job! 👍 You really know your stuff!';
    } else {
        message = 'Better luck next time! 😅 Keep learning!';
    }
    finalMessageEl.textContent = message;

    finalScoreEl.style.animation = 'none';
    finalScoreEl.offsetHeight;
    finalScoreEl.style.animation = null;
};

// --- EVENT LISTENERS ---
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', () => switchSlide(endScreen, startScreen));
lifelineBtn.addEventListener('click', useLifeline);