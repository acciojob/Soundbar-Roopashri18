//your JS code here. If required.
const sounds = [
    "applause",
    "boo",
    "gasp",
    "tada",
    "victory",
    "wrong"
];

const buttons = document.getElementById("buttons");

let currentAudio = null;

// Create sound buttons
sounds.forEach(function(sound) {

    const button = document.createElement("button");

    button.className = "btn";
    button.textContent = sound;

    button.addEventListener("click", function() {

        // Stop previously playing audio
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        // Play selected sound
        currentAudio = new Audio(`sounds/${sound}.mp3`);

        currentAudio.play();

    });

    buttons.appendChild(button);

});

// Create stop button
const stopButton = document.createElement("button");

stopButton.className = "stop";
stopButton.textContent = "stop";

stopButton.addEventListener("click", function() {

    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

});

buttons.appendChild(stopButton);