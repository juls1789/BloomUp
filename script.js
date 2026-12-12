
// QUOTES

let quotes = [
    "I am capable of learning and becoming better every day.",
    "Believe in yourself and your abilities.",
    "Small progress is still progress.",
    "You are stronger than you think.",
    "Every day is a new opportunity to grow.",
    "Don't give up. Great things take time."
];

let quoteNumber = 0;

function newQuote() {
    document.getElementById("quote").innerHTML = quotes[quoteNumber];

    quoteNumber++;

    if (quoteNumber >= quotes.length) {
        quoteNumber = 0;
    }
}


// GOALS

let goals = [];

function addGoal() {
    let goalInput = document.getElementById("goalInput");
    let goal = goalInput.value.trim();

    if (goal === "") {
        alert("Please enter a goal.");
        return;
    }

    goals.push({
        text: goal,
        completed: false
    });

    goalInput.value = "";

    displayGoals();
}

function displayGoals() {
    let goalList = document.getElementById("goalList");

    goalList.innerHTML = "";

    goals.forEach(function(goal, index) {
        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = goal.completed;

        checkbox.addEventListener("change", function() {
            goals[index].completed = checkbox.checked;
            displayGoals();
        });

        let span = document.createElement("span");
        span.textContent = goal.text;

        if (goal.completed) {
            span.style.textDecoration = "line-through";
        }

        li.appendChild(checkbox);
        li.appendChild(span);

        goalList.appendChild(li);
    });

    updateProgress();
}

function updateProgress() {
    let completed = 0;

    goals.forEach(function(goal) {
        if (goal.completed) {
            completed++;
        }
    });

    let percentage = 0;

    if (goals.length > 0) {
        percentage = Math.round((completed / goals.length) * 100);
    }

    document.getElementById("progress").innerHTML =
        percentage + "% Completed";

    document.getElementById("progressBar").style.width =
        percentage + "%";
}


// CONFIDENCE CHALLENGE

let challenges = [
    "Say one kind thing about yourself.",
    "Write down three things you are grateful for.",
    "Try something new today.",
    "Believe in your abilities.",
    "Celebrate one small achievement.",
    "Give yourself a compliment."
];

let challengeNumber = 0;

function newChallenge() {
    document.getElementById("challenge").innerHTML =
        challenges[challengeNumber];

    challengeNumber++;

    if (challengeNumber >= challenges.length) {
        challengeNumber = 0;
    }
}


// MOOD CHECK-IN

function checkMood(mood) {
    let result = "";

    if (mood === "Happy") {
        result = "That's wonderful! Keep spreading positivity!";
    }
    else if (mood === "Okay") {
        result = "It's okay to have an ordinary day. Keep going!";
    }
    else if (mood === "Tired") {
        result = "Take a rest. You deserve a break!";
    }
    else if (mood === "Sad") {
        result = "It's okay not to be okay. Be kind to yourself.";
    }

    document.getElementById("moodResult").innerHTML = result;
}
