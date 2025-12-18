const questions = [
    {
        question: "Qual e o maior animal do mundo?",
        answers: [
            { id: 1, text:"Tubarao", correct:false},
            { id: 2, text:"Baleia Azul", correct:true},
            { id: 3, text:"Elefante", correct:false},
            { id: 4, text:"Girafa", correct:false},
        ]   
    },
    {
        question: "Qual e o maior Deserto do mundo?",
        answers: [
            { id: 1, text:"Kalahari", correct:false},
            { id: 2, text:"Gobi", correct:false},
            { id: 3, text:"Saara", correct:false},
            { id: 4, text:"Antartica", correct:true},
        ]
    },
    {     
        question: "Qual e o menor continentedo mundo?",
        answers: [
            { id: 1, text:"Asia", correct:false},
            { id: 2, text:"Austria", correct:true},
            { id: 3, text:"Artico", correct:false},
            { id: 4, text:"Africa", correct:false},
         ]
     }, 
     {
        question: "Qual e o menor pais do mundo?",
        answers: [
            { id: 1, text:"Vaticano", correct:true},
            { id: 2, text:"Butao", correct:false},
            { id: 3, text:"Nepal", correct:false},
            { id: 4, text:"Shri Lanka", correct:false},
        ]
    },
];

const questionElement = document.getElementById("questions");
const answersButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

currentQuestonIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Proximo";
    showQuestion();
}

function resetState() {
    nextButton.style.display = "none";
    while (answersButtons.firstChild) {
        answersButtons.removeChild(answersButtons.firstChild);
    }
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
     const button = document.createElement("button");
     button.innerHTML = answer.text;
     button.dataset.id = answer.id;
     button.classList.add("btn");
     button.addEventListener("click", selectAnswer);
     answersButtons.appendChild(button);
  });
}

function selectAnswer(e) {
    answers = questions[currentQuestionIndex].answers;
    const correctAnswer = answers.filter((answer) => answer.correct == true)[0];

    const selectedBtn = e.target;
    const Iscorrect = selectedBtn.dataset.id == correctAnswer.id;
    if (Iscorrect) {
        selectedBtn.classList.add("corrent");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answersButtons.children).forEach((button) => {
    button.disabled = true;    
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `Voce acertou ${score} de ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
      if (currentQuestionIndex < questions.length) {
        showQuestion();
      } else {
        showScore();
      }
}

nextButton.addEventListener("click", () =>{
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
})

startQuiz(); 