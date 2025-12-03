const question = [
    {
        question: "Qual desses animais é típico da Amazônia?",
        answers: [
            { id: 1, text: "Urso-polar", correct:false},
            { id: 2, text: "Leopardo-das-neves", correct:false},
            { id: 3, text: "Boto-cor-de-rosa", correct:true},
            { id: 4, text: "Pinguim-imperador", correct:false},
        ]
    },

    {
        question: "Qual desses animais é um felino brasileiro?",
        answers: [
            { id: 1, text: "Tigre-siberiano", correct:false},
            { id: 2, text: "Guepardo", correct:false},
            { id: 3, text: "Lince-ibérico", correct:false},
            { id: 4, text: "Oça-pintada", correct:true},
        ]
    },

    {
        question: "O mico-leão-dourado é encontrado principalmente em qual região?",
        answers: [
            { id: 1, text: "Pantanal", correct:false},
            { id: 2, text: "Mata Atlântica", correct:true},
            { id: 3, text: "Caatinga", correct:false},
            { id: 4, text: "Cerrado", correct:false},
        ]
    },

    {
        question: "Qual desses animais vive no Pantanal?",
        answers: [
            { id: 1, text: "Jacaré-do-pantanal", correct:true},
            { id: 2, text: "Canguru", correct:false},
            { id: 3, text: "Rinoceronte", correct:false},
            { id: 4, text: "Panda-vermelho", correct:false},
        ]
    },
]

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answear-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz () {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Próxima";
    showQuestion();
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
      }
    }

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.array.forEach((answer) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.dataset.id = answer.id;
        button.classList.add("btn");
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    })
}

function selectAnswer(e) {
    answers = questions[currentQuestionIndex].answers;
    const correctAnswer = answers.filter ((answer) => answer.correct == true)[0]; 

    const selectedBtn = e.target;
    const isCorrect= selectedBtn.dataset.id == correctAnswer.id;
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach((button) => {
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `Você acertou ${score} de ${questions.lenght}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex <question.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (durrentQuestionIndex < question.lenght) {
        handleNextButton();
    } else {
        startQuiz();
    }
    })


startQuiz();