document.addEventListener('DOMContentLoaded', function() {
    // Quiz questions based on Components.html
    const questions = [
        {
            question: "What is the 'brain' of the robot?",
            options: ["Sensors", "Motors", "Controller / Microcontroller", "Battery"],
            correct: 2
        },
        {
            question: "What are examples of sensors?",
            options: ["Electric motors", "Touch sensors, temperature sensors", "Robot frame", "Software"],
            correct: 1
        },
        {
            question: "What is the role of motors (Actuators)?",
            options: ["Make the robot move", "Provide power", "Connect to the internet", "Programming"],
            correct: 0
        }
    ];

    let currentQuestion = 0;
    let score = 0;

    // Function to show question
    function showQuestion() {
        const quizDiv = document.getElementById('quiz');
        if (currentQuestion < questions.length) {
            quizDiv.innerHTML = `
                <h3>${questions[currentQuestion].question}</h3>
                ${questions[currentQuestion].options.map((opt, index) => 
                    `<button onclick="checkAnswer(${index})">${opt}</button>`
                ).join('')}
            `;
        } else {
            quizDiv.innerHTML = `<h3>Quiz ended! Your score: ${score}/${questions.length}</h3>`;
        }
    }

    // Check answer function
    window.checkAnswer = function(selected) {
        if (selected === questions[currentQuestion].correct) {
            score++;
            alert('Correct!');
        } else {
            alert('Wrong! The correct answer is: ' + questions[currentQuestion].options[questions[currentQuestion].correct]);
        }
        currentQuestion++;
        showQuestion();
    };

    // Start the quiz if the div exists (we'll add it to Components.html)
    showQuestion();
});