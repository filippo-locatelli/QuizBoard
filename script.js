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

questionCells.forEach((q, i) => 
    q.addEventListener("click", () => displayQuestion(i))    
);

answerCells.forEach(a => 
    a.addEventListener("click", () => dialog.close())
);

window.addEventListener("load", async () => {
    try {
        originalText = await openFile();
        [categories, ...questions] = originalText.split(";");
        console.log(questions);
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
    console.log(questions.length);
    questionCells.forEach((c, i) => {
        if (i >= questions.length - 1) {
            c.style.display = "none";
        } else {
            const p = questions[i].split(",\r\n").map(line => line.split(": ")[1])[1];
            c.textContent = "$ " + p;  
        }
 
    });
}

function displayQuestion(i) {
    dialog.showModal(); 
    manageQuestion(questions[i]);
}

function manageQuestion(text) {
    const [question, points, ...ans] = 
            text.split(",\r\n").map(line => line.split(": ")[1]);
    questionText.textContent = question;
    questionPoints.textContent = `points: ${points}`;
    answerTexts.forEach((a,i) => a.textContent = ans[i]);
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

