// Simple audio player logic for the four-language song

const languageSelect = document.getElementById("language-number");
const playButton = document.getElementById("play-button");
const pauseButton = document.getElementById("pause-button");
const statusEl = document.getElementById("player-status");
const currentLanguageLabel = document.getElementById(
  "current-language-label"
);
const audioEl = document.getElementById("audio-element");

// Map language numbers to metadata and audio files.
// Replace the placeholder paths with real audio files when available.
const tracks = {
  1: {
    id: "fi",
    label: "1 · Finnish",
    description: "Finnish version",
    // TODO: Replace with your real audio file path
    src: "audio/head-shoulders-fi.mp3",
  },
  2: {
    id: "en",
    label: "2 · English",
    description: "English version",
    src: "audio/head-shoulders-en.mp3",
  },
  3: {
    id: "de",
    label: "3 · German",
    description: "German version",
    src: "audio/head-shoulders-de.mp3",
  },
  4: {
    id: "ja",
    label: "4 · Japanese",
    description: "Japanese version",
    src: "audio/head-shoulders-ja.mp3",
  },
};

function updateCurrentLanguageLabel() {
  const selected = tracks[languageSelect.value];
  if (!selected) return;
  currentLanguageLabel.innerHTML = `Now selected: <strong>${selected.label}</strong>`;
  statusEl.textContent = `Ready to play ${selected.description}.`;
}

async function playSelectedTrack() {
  const selected = tracks[languageSelect.value];
  if (!selected) {
    statusEl.textContent = "Please choose a valid language number.";
    return;
  }

  // Update audio source only if it changed
  if (audioEl.getAttribute("data-track-id") !== String(languageSelect.value)) {
    audioEl.src = selected.src;
    audioEl.setAttribute("data-track-id", String(languageSelect.value));
  }

  try {
    await audioEl.play();
    statusEl.textContent = `Playing ${selected.description}…`;
  } catch (err) {
    // Browsers sometimes block autoplay; show a friendly message.
    statusEl.textContent =
      "Unable to start playback automatically. Please try pressing Play again after interacting with the page.";
    // eslint-disable-next-line no-console
    console.warn("Playback error:", err);
  }
}

function pauseTrack() {
  if (!audioEl.paused) {
    audioEl.pause();
    const selected = tracks[languageSelect.value];
    if (selected) {
      statusEl.textContent = `Paused ${selected.description}.`;
    } else {
      statusEl.textContent = "Playback paused.";
    }
  }
}

// Event wiring
languageSelect.addEventListener("change", () => {
  updateCurrentLanguageLabel();
});

playButton.addEventListener("click", () => {
  playSelectedTrack();
});

pauseButton.addEventListener("click", () => {
  pauseTrack();
});

audioEl.addEventListener("ended", () => {
  const selected = tracks[languageSelect.value];
  if (selected) {
    statusEl.textContent = `Finished playing ${selected.description}.`;
  }
});

// Initial state
updateCurrentLanguageLabel();

