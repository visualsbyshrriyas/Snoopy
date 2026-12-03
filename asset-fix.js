/* GitHub Pages asset and audio fixes; loaded after script.js so its existing
   controls and event handlers remain in place. */
(() => {
  const audioFile = "./JVKE%20-%20her%20(official%20lyric%20video).mp3";
  const note = document.querySelector("#audioNote");
  const playButton = document.querySelector("#playBtn");
  const disc = document.querySelector("#disc");
  const bar = document.querySelector("#bar");
  const time = document.querySelector("#time");

  // Use the exact root-level filename, URL-encoded for spaces and parentheses.
  CONFIG.song.file = audioFile;
  audio.pause();
  audio.src = audioFile;
  audio.load();

  // The missing optional flowerMessage should not render the word "undefined".
  const flowerMessage = document.querySelector("#flMsg");
  if (flowerMessage && flowerMessage.textContent === "undefined") {
    flowerMessage.textContent = "";
  }

  const formatTime = seconds => {
    if (!Number.isFinite(seconds)) return "0:00";
    return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
  };

  audio.addEventListener("loadedmetadata", () => {
    if (bar) bar.value = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  });

  audio.addEventListener("play", () => {
    if (playButton) playButton.innerHTML = "&#10074;&#10074;";
    if (disc) disc.classList.add("spin");
    if (note) note.textContent = "";
  });

  audio.addEventListener("pause", () => {
    if (playButton) playButton.innerHTML = "&#9654;";
    if (disc) disc.classList.remove("spin");
  });

  audio.addEventListener("error", () => {
    // Defer until the existing play() rejection handler has had a chance to run.
    window.setTimeout(() => {
      if (!audio.error || !note) return;
      note.textContent = "The song could not be loaded. Please check that the MP3 is available in the repository root.";
      if (playButton) playButton.innerHTML = "&#9654;";
      if (disc) disc.classList.remove("spin");
    }, 0);
  });

  audio.addEventListener("timeupdate", () => {
    if (time) time.textContent = formatTime(audio.currentTime);
  });
})();
