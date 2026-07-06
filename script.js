const questionCells = document.querySelectorAll(".question");
const categoryHeaders = document.querySelectorAll(".header");
const answerCells = document.querySelectorAll(".answer");
const dialog = document.getElementById("question-dialog");
const questionText = document.getElementById("question-text");
const questionPoints = document.getElementById("question-points");
const answerTexts = document.querySelectorAll(".answer-text");

let originalText = "";
let categories = "";
let questions = "";
let correctAnswer = 100;

questionCells.forEach((q, i) => 
    q.addEventListener("click", () => displayQuestion(i))    
);

answerCells.forEach((a,i) => 
    a.addEventListener("click", () => checkAnswer(a,i))
);

window.addEventListener("load", async () => {
    try {
        originalText = await openFile();
        [categories, ...questions] = originalText.split(";\r\n");
        displayCategories();
        displayPoints();
    } catch (e) {
        console.error(e);
    }
});

async function openFile() {
    const response = await fetch("questions.txt");
    if (!response.ok)
        throw new Error("Cannot Open File");
    return await response.text();
}

function displayCategories() {
    const cats = categories.split(": ")[1].split(", ");
    categoryHeaders.forEach((c, i) => c.textContent = cats[i]);
}

function displayPoints() {
    questionCells.forEach((c, i) => {
        if (i >= questions.length - 1) {
            c.style.display = "none";
        } else {
            const p = questions[i].split(",\r\n")[1].replace(`points: `, "");
            c.textContent = "$ " + p;  
        }
    });
}

function displayQuestion(i) {
    answerCells.forEach(a => {
        a.classList.remove("correct");
        a.classList.remove("incorrect");
        correctAnswer = 100;
    })
    dialog.showModal(); 
    manageQuestion(questions[i]);
}

function manageQuestion(text) {
    const [question, points, ...ans] = 
            text.split(",\r\n")/* .map(line => line.split(": ")[1]) */;
    questionText.textContent = question.replace("question: ", "");
    questionPoints.textContent = points;
    answerTexts.forEach((a,i) => {
        if(ans[i].includes("(<-)")){
            correctAnswer = i;
            ans[i] = ans[i].replace("(<-)", "");
            console.log(ans[i]);
        }
        a.textContent = ans[i].replace(`answer${i+1}: `, "");     
    });
}

function checkAnswer (d, i) {
    if (correctAnswer === i) {
        d.classList.add("correct")
    } else {
        d.classList.add("incorrect")
    }
}


/* function readQuestion(i) {;
    const filename = `/questions/question${i}.txt`;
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
} */

