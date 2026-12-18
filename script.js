// ==========================================
// SIGNALVERSE — FINAL JAVASCRIPT
// ==========================================


// ==========================================
// 1. SCREEN NAVIGATION
// ==========================================

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const screen = document.getElementById(screenId);

    if (screen) {
        screen.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}


// ==========================================
// 2. RADIO MESSAGE
// ==========================================

let radioMessage = "";
let currentRadioStage = 0;

const radioStages = [
    {
        title: "Your phone creates a signal",
        description: "When you send a message, your phone converts the information into digital data. It then uses radio waves to communicate with a nearby cell tower."
    },
    {
        title: "The cell tower receives it",
        description: "The cell tower receives the radio signal and passes the information into the mobile network."
    },
    {
        title: "The network carries your message",
        description: "The mobile network routes your message towards the network serving the person you want to contact."
    },
    {
        title: "Jamie's phone receives it!",
        description: "The destination phone receives the information and displays your message. Your message has arrived!"
    }
];

const messageInput = document.getElementById("messageInput");

messageInput.addEventListener("input", () => {
    document.getElementById("messageCount").textContent =
        messageInput.value.length;
});


function startRadioJourney() {
    if (!messageInput.value.trim()) {
        alert("Write a message before sending!");
        return;
    }

    radioMessage = messageInput.value.trim();
    currentRadioStage = 0;

    showScreen("radioJourney");
    updateRadioStage();
}


function updateRadioStage() {
    const stage = radioStages[currentRadioStage];

    document.getElementById("stageNumber").textContent =
        `0${currentRadioStage + 1} / 04`;

    document.getElementById("radioStageTitle").textContent =
        stage.title;

    document.getElementById("radioStageDescription").textContent =
        stage.description;

    document.getElementById("deliveredMessage").textContent =
        radioMessage;

    document.getElementById("radioProgress").style.width =
        ((currentRadioStage + 1) / 4) * 100 + "%";

    document.querySelectorAll(".route-stop").forEach((stop, index) => {
        stop.classList.toggle("active-stop", index <= currentRadioStage);
    });

    document.getElementById("radioNextButton").textContent =
        currentRadioStage === 3
            ? "Enter the Signal Lab →"
            : "Next stage →";
}


function nextRadioStage() {
    if (currentRadioStage < 3) {
        currentRadioStage++;
        updateRadioStage();
    } else {
        showScreen("signalLab");
    }
}


// ==========================================
// 3. SIGNAL LAB
// ==========================================

let obstaclePresent = false;
let experimentHistory = [];
let missionCompleted = false;
let testInProgress = false;


// Simplified educational model.
// This is not a real mobile-network formula.

function calculateSignalStrength(distance, obstacle) {
    let strength = 100 - (distance - 5) * 0.8;

    if (obstacle) {
        strength *= 0.75;
    }

    return Math.max(5, Math.min(100, Math.round(strength)));
}


function updateSignalLab() {
    const slider = document.getElementById("distanceSlider");

    const distance = Number(slider.value);

    const strength = calculateSignalStrength(
        distance,
        obstaclePresent
    );

    document.getElementById("distanceValue").textContent =
        distance + " m";

    document.getElementById("signalPercentage").textContent =
        strength;

    document.getElementById("signalMeterFill").style.width =
        strength + "%";

    const meter = document.getElementById("signalMeterFill");

    if (strength >= 70) {
        meter.style.background = "#79c9a4";
        document.getElementById("signalResult").textContent =
            "Strong signal! 📶";

        document.getElementById("signalExplanation").textContent =
            "The receiver has a relatively strong signal in this simulation.";

    } else if (strength >= 40) {
        meter.style.background = "#f4c65e";

        document.getElementById("signalResult").textContent =
            "Signal getting weaker";

        document.getElementById("signalExplanation").textContent =
            "The signal is weaker. Try moving the receiver closer.";

    } else {
        meter.style.background = "#f17e6d";

        document.getElementById("signalResult").textContent =
            "Weak signal!";

        document.getElementById("signalExplanation").textContent =
            "The simulated signal is now weak. Communication may become unreliable.";
    }

    document.getElementById("signalWaves").style.opacity =
        Math.max(0.15, strength / 100);

    document.getElementById("signalObstacle").style.display =
        obstaclePresent ? "block" : "none";

    if (!testInProgress) {
        document.getElementById("receiverStatus").textContent =
            "Waiting for message";
    }

    return strength;
}


document.getElementById("distanceSlider").addEventListener(
    "input",
    updateSignalLab
);


function toggleObstacle() {
    obstaclePresent = !obstaclePresent;

    document.getElementById("obstacleToggle").textContent =
        obstaclePresent
            ? "🏢 Remove obstacle"
            : "🏢 Add obstacle";

    updateSignalLab();
}


// Send a test message

function sendTestSignal() {
    if (testInProgress) return;

    const distance = Number(
        document.getElementById("distanceSlider").value
    );

    const obstacle = obstaclePresent;

    const strength = calculateSignalStrength(
        distance,
        obstacle
    );

    testInProgress = true;

    document.getElementById("receiverStatus").textContent =
        "Sending message...";

    document.getElementById("testFeedback").textContent =
        "Your message is travelling through the air...";

    const packet = document.getElementById("travellingPacket");

    packet.classList.remove("packet-moving");

    void packet.offsetWidth;

    packet.classList.add("packet-moving");

    setTimeout(() => {
        const successful = strength >= 70;

        testInProgress = false;

        if (successful) {
            document.getElementById("receiverStatus").textContent =
                "Message received! 🎉";

            document.getElementById("testFeedback").textContent =
                `Success! Jamie received your message. Signal strength: ${strength}%.`;

            completeMission();

        } else {
            document.getElementById("receiverStatus").textContent =
                "Message not delivered";

            document.getElementById("testFeedback").textContent =
                `The simulated signal was too weak (${strength}%). Try reducing the distance or removing the obstacle.`;
        }

        saveExperiment(distance, obstacle, strength, successful);

    }, 1400);
}


// ==========================================
// 4. EXPERIMENT HISTORY
// ==========================================

function saveExperiment(distance, obstacle, strength, successful) {
    experimentHistory.push({
        distance,
        obstacle,
        strength,
        successful
    });

    renderExperimentHistory();
}


function renderExperimentHistory() {
    const list = document.getElementById("experimentList");

    if (!experimentHistory.length) {
        list.innerHTML =
            "<p>No experiments yet. Send your first test message!</p>";

        return;
    }

    list.innerHTML = experimentHistory.map((experiment, index) => `
        <div class="experiment-entry">
            <strong>Experiment ${index + 1}</strong>
            <span>Distance: ${experiment.distance} m</span>
            <span>${experiment.obstacle ? "Obstacle present" : "No obstacle"}</span>
            <span>Signal: ${experiment.strength}%</span>
            <span>${experiment.successful ? "✅ Delivered" : "❌ Not delivered"}</span>
        </div>
    `).join("");
}


function clearExperiments() {
    experimentHistory = [];
    renderExperimentHistory();
}


// ==========================================
// 5. MINI MISSION
// ==========================================

function completeMission() {
    if (missionCompleted) return;

    missionCompleted = true;

    const status = document.getElementById("missionStatus");

    status.textContent =
        "🎉 Mission completed! Jamie received your message!";

    status.classList.add("mission-complete");
}


// ==========================================
// 6. ELECTRICAL CIRCUIT
// ==========================================

let circuitClosed = false;


function updateCircuit() {
    const title = document.getElementById("circuitTitle");
    const description = document.getElementById("circuitDescription");
    const button = document.getElementById("circuitToggle");
    const bulb = document.getElementById("bulbGlow");
    const switchArm = document.getElementById("switchArm");

    if (circuitClosed) {
        title.textContent = "The circuit is closed! 💡";

        description.textContent =
            "The conducting path is complete, allowing electric current to flow.";

        button.textContent = "Open the switch →";

        bulb.classList.add("bulb-on");

        switchArm.innerHTML =
            '<line x1="200" y1="90" x2="300" y2="90" class="switch-arm"/>';

    } else {
        title.textContent = "The circuit is open";

        description.textContent =
            "The path is broken. Electric current cannot flow around the circuit.";

        button.textContent = "Close the switch →";

        bulb.classList.remove("bulb-on");

        switchArm.innerHTML =
            '<line x1="200" y1="90" x2="220" y2="65" class="switch-arm"/>';
    }
}


function toggleCircuit() {
    circuitClosed = !circuitClosed;
    updateCircuit();
}


function resetCircuit() {
    circuitClosed = false;
    updateCircuit();
}


// ==========================================
// 7. BIOLOGICAL SIGNALS
// ==========================================

const neuronDescriptions = {
    dendrites:
        "Dendrites receive signals from other neurons or sensory cells.",

    body:
        "The cell body contains the nucleus and maintains the neuron's activities.",

    axon:
        "The axon carries electrical impulses away from the cell body.",

    terminals:
        "Axon terminals communicate with another cell, often using chemical neurotransmitters."
};


function explainNeuronPart(part) {
    document.getElementById("neuronExplanation").textContent =
        neuronDescriptions[part];
}


function triggerNerveSignal() {
    const signal = document.getElementById("nerveSignal");

    signal.classList.remove("nerve-moving");

    void signal.getBoundingClientRect();

    signal.classList.add("nerve-moving");
}


function resetNeuron() {
    const signal = document.getElementById("nerveSignal");

    signal.classList.remove("nerve-moving");

    document.getElementById("neuronExplanation").textContent =
        "Select a part of the neuron to discover what it does.";
}


// ==========================================
// 8. FINAL CHALLENGE
// ==========================================

let quizScore = 0;

let answeredQuestions = new Set();


function checkAnswer(questionNumber, selectedAnswer, correctAnswer) {
    const question = document.querySelector(
        `[data-question="${questionNumber}"]`
    );

    if (!question || answeredQuestions.has(questionNumber)) {
        return;
    }

    answeredQuestions.add(questionNumber);

    const correct = selectedAnswer === correctAnswer;

    if (correct) {
        quizScore++;
    }

    question.querySelectorAll("button").forEach(button => {
        button.disabled = true;
    });

    const feedback = question.querySelector(".answer-feedback");

    feedback.textContent = correct
        ? "Correct! Great work! 🎉"
        : "Not quite! Keep learning!";

    feedback.style.color = correct ? "#3b9b6c" : "#d96557";

    document.getElementById("quizScore").textContent = quizScore;

    if (answeredQuestions.size === 5) {
        showQuizResult();
    }
}


function showQuizResult() {
    const result = document.getElementById("quizResult");

    let message;

    if (quizScore === 5) {
        message = "Perfect score! You're a signal superstar! 🌟";
    } else if (quizScore >= 3) {
        message = "Great job! You've learned a lot! 🎉";
    } else {
        message = "Good effort! Keep exploring and try again! 💛";
    }

    result.textContent = `${message} Your final score: ${quizScore}/5`;
}


function resetQuiz() {
    quizScore = 0;
    answeredQuestions.clear();

    document.getElementById("quizScore").textContent = "0";

    document.getElementById("quizResult").textContent = "";

    document.querySelectorAll("[data-question]").forEach(question => {
        question.querySelectorAll("button").forEach(button => {
            button.disabled = false;
        });

        question.querySelector(".answer-feedback").textContent = "";
    });
}


// ==========================================
// 9. INITIALISE THE WEBSITE
// ==========================================

updateSignalLab();
updateCircuit();

console.log("SIGNALVERSE is ready! ✨");