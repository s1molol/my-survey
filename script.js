const questions = [

{
    question:"Привіт🤩",
    answers:[
        "Привіт✌",
        "Хайль✌",
        "І тобі не хворать✌",
        "Здоров✌"
    ]
},

{
    question:"Як справи?¿",
    answers:[
        "Все добре☺",
        "Все класно☺",
        "Могло б бути і краще㋡",
        "Погано☹"
    ]
},

{
    question:"В тебе є на щось алергія?",
    answers:[
        "Так є, в тг напишу✅",
        "Ні, немає❌",
        "Так є, але не напишу💫"
    ]
},

{
    question:"Ти любиш торти?",
    answers:[
        "Так✅",
        "Ні❌"
    ]
},

{
    question:"Ти ще вважаєш мене за друга?",
    answers:[
        "Так💙",
        "Так, але не так як раніше🖤",
        "50/50🖤",
        "Ні💔"
    ]
},

{
    question:"Ти будеш далі спілкуватися зі мною?",
    answers:[
        "Так✅",
        "За настроєм⚠️",
        "Інколи⚠️",
        "Ні❌"
    ]
},

{
    question:"Я вже задовбав питаннями?",
    answers:[
        "Так✅",
        "Єстественно⭐",
        "Ні❌",
        "Ще ні💫"
    ]
},

{
    question:"Як опрос? Я старався",
    answers:[
        "Потужний🏆",
        "Можна було б і краще🤭",
        "Взагалі не сподобалось👽",
        "Поганий👎"
    ]
}

];

let currentQuestion = 0;
let selectedAnswers = [];

function showQuestion(){

    const q = questions[currentQuestion];

    document.getElementById("question").innerText = q.question;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach(answer => {

        const button = document.createElement("div");

        button.className = "answer";
        button.innerText = answer;

        button.onclick = function(){

            selectedAnswers.push(answer);

            currentQuestion++;

            if(currentQuestion < questions.length){
                showQuestion();
            }
            else{
                finishQuiz();
            }
        };

        answersDiv.appendChild(button);
    });
}

function finishQuiz(){

    document.getElementById("questionBlock").style.display = "none";
    document.getElementById("result").style.display = "block";

    document.getElementById("resultText").innerHTML =
        selectedAnswers.join("<br>");

    sendToGoogle({
        questions: questions.map(q => q.question),
        answers: selectedAnswers,
        time: new Date().toISOString()
    });
}

showQuestion();

function sendToGoogle(data) {
    fetch("https://script.google.com/macros/s/AKfycbxv7M6tOuwVfCxszSdwwzUtPR_5MoqeZys7RKCa4Gn4PEvKPf48lZShJXwe6ZxrC9G5gw/exec", {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        }
    }).catch(err => console.error("Помилка відправки:", err));
}