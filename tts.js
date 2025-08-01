function speakText() {
  const text = document.getElementById("text").value;
  if (!text.trim()) {
    alert("Please enter some text first!");
    return;
  }

  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
  }

  speech = new SpeechSynthesisUtterance(text);
  speech.lang = 'en-US';
  window.speechSynthesis.speak(speech);

  // Reset button to "Pause"
  const pauseBtn = document.getElementById("pauseBtn");
  pauseBtn.innerText = "⏸️ Pause";
}

function togglePause() {
  const pauseBtn = document.getElementById("pauseBtn");

  if (window.speechSynthesis.speaking) {
    if (window.speechSynthesis.paused) {
      // Resume speech
      window.speechSynthesis.resume();
      pauseBtn.innerText = "⏸️ Pause";
    } else {
      // Pause speech
      window.speechSynthesis.pause();
      pauseBtn.innerText = "▶️ Resume";
    }
  }
}



