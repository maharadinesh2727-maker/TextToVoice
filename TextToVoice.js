const text = document.getElementById("text");
const voiceSelect = document.getElementById("voice");

const rate = document.getElementById("rate");
const rateValue = document.getElementById("rateValue");

const speakBtn = document.getElementById("speakBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const stopBtn = document.getElementById("stopBtn");

let voices = [];

function loadVoices() {
    voices = speechSynthesis.getVoices();

    voiceSelect.innerHTML = "";

    voices.forEach((voice, index) => {
        const option = document.createElement("option");

        option.value = index;
        option.textContent = `${voice.name} (${voice.lang})`;

        voiceSelect.appendChild(option);
    });
}

loadVoices();

speechSynthesis.onvoiceschanged = loadVoices;


speakBtn.addEventListener("click", () => {

    if (text.value.trim() === "") {
        alert("Please enter some text!");
        return;
    }

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text.value);

    const selectedVoice = voices[voiceSelect.value];

    if (selectedVoice) {
        speech.voice = selectedVoice;
    }

    speech.rate = rate.value;

    speechSynthesis.speak(speech);
});


pauseBtn.addEventListener("click", () => {
    speechSynthesis.pause();
});


resumeBtn.addEventListener("click", () => {
    speechSynthesis.resume();
});


stopBtn.addEventListener("click", () => {
    speechSynthesis.cancel();
});


rate.addEventListener("input", () => {
    rateValue.textContent = rate.value;
});