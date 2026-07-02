const questions = document.querySelectorAll(".question");
const dialog = document.getElementById("question-dialog");
const questionText = dialog.querySelector("p");

questions.forEach(q => 
    q.addEventListener("click", displayQuestion)
);

function displayQuestion() {
    dialog.showModal(); 
    readQuestion();
}

function readQuestion() {
    fetch("questions.txt")
        .then(response => {
            if (!response.ok) {
            throw new Error("Cannot Open File");
            }
            return response.text();
        })
        .then(text => {
            questionText.textContent = text;
        })
        .catch(e => {
            console.error(e);
        });
}
