const questions = document.querySelectorAll(".question");
const answers = document.querySelectorAll(".answer");
const dialog = document.getElementById("question-dialog");
const questionText = document.getElementById("question-text");
const questionPoints = document.getElementById("question-points");
const answerTexts = document.querySelectorAll(".answer-text");

questions.forEach((q, i) => 
    q.addEventListener("click", () => displayQuestion(i))    
);

answers.forEach(a => 
    a.addEventListener("click", () => dialog.close())
)

function displayQuestion(i) {
    dialog.showModal(); 
    readQuestion(i);
}

function readQuestion(i) {;
    const filename = `/questions/question${i}.txt`;
    console.log(filename);
    fetch(filename)
        .then(response => {
            if (!response.ok) {
                throw new Error("Cannot Open File");
            }
            return response.text();
        })
        .then(text => {
            manageQuestion(text);
        })
        .catch(e => {
            console.error(e);
        });
}

function manageQuestion(text) {
    const [question, points, ...ans] = 
            text.split(",\r\n").map(line => line.split(": ")[1]);
    questionText.textContent = question;
    questionPoints.textContent = `points: ${points}`;
    answerTexts.forEach((a,i) => a.textContent = ans[i]);
}
