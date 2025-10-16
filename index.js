const rollButton = document.getElementById("roll-button");
const diceElement = document.getElementById("dice");
const rollHistoryElement = document.getElementById("roll-history");

const rollHistory = [];
const INITIAL_FACE_VALUE = 5;
const ROLL_ANIMATION_DURATION_MS = 1000;
const prefersReducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

updateDiceFace(INITIAL_FACE_VALUE);

rollButton.addEventListener("click", handleRollRequest);
document.addEventListener("keydown", (event) => {
    if (event.repeat) {
        return;
    }

    if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        handleRollRequest();
    }
});

function handleRollRequest() {
    if (rollButton.disabled) {
        return;
    }

    if (prefersReducedMotionQuery.matches) {
        finalizeRoll();
        return;
    }

    startAnimatedRoll();
}

function startAnimatedRoll() {
    rollButton.disabled = true;
    rollButton.setAttribute("aria-busy", "true");
    diceElement.classList.add("roll-animation");

    window.setTimeout(() => {
        finalizeRoll();
        diceElement.classList.remove("roll-animation");
        rollButton.disabled = false;
        rollButton.removeAttribute("aria-busy");
    }, ROLL_ANIMATION_DURATION_MS);
}

function finalizeRoll() {
    const rollValue = rollDice();
    updateDiceFace(rollValue);
    rollHistory.push(rollValue);
    updateRollHistory();
}

function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

function updateDiceFace(value) {
    diceElement.textContent = getDiceFace(value);
    diceElement.setAttribute("aria-label", `Dice showing ${value}`);
}

function updateRollHistory() {
    const fragment = document.createDocumentFragment();

    rollHistory.forEach((rollValue, index) => {
        const listItem = document.createElement("li");
        listItem.textContent = `Roll ${index + 1}: `;

        const face = document.createElement("span");
        face.textContent = getDiceFace(rollValue);

        listItem.appendChild(face);
        fragment.appendChild(listItem);
    });

    rollHistoryElement.innerHTML = "";
    rollHistoryElement.appendChild(fragment);
}

function getDiceFace(value) {
    const baseCodePoint = 9855;
    return String.fromCodePoint(baseCodePoint + value);
}
