
// ========================================
// YOUTUBE VIDEO PREVIEW
// ========================================

const videoURL = document.getElementById("videoURL");
const findButton = document.getElementById("findButton");
const error = document.getElementById("error");
const previewSection = document.getElementById("previewSection");
const videoFrame = document.getElementById("videoFrame");
const youtubeLink = document.getElementById("youtubeLink");

// Extract and validate YouTube video ID
function getVideoID(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();

    let id = null;

    if (host === "youtu.be") {
      id = url.pathname.split("/")[1];
    } else if (
      [
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "youtube-nocookie.com",
        "www.youtube-nocookie.com"
      ].includes(host)
    ) {
      if (url.pathname === "/watch") {
        id = url.searchParams.get("v");
      } else {
        const match = url.pathname.match(
          /^\/(?:embed|shorts)\/([^/?]+)/
        );

        id = match ? match[1] : null;
      }
    }

    return id && /^[a-zA-Z0-9_-]{11}$/.test(id)
      ? id
      : null;

  } catch {
    return null;
  }
}

// Find and display YouTube video
function findVideo() {
  const id = getVideoID(videoURL.value.trim());

  if (!id) {
    error.textContent =
      "Please enter a valid YouTube video URL.";

    previewSection.classList.add("hidden");
    videoFrame.src = "";

    return;
  }

  error.textContent = "";

  videoFrame.src =
    "https://www.youtube-nocookie.com/embed/" + id;

  youtubeLink.href =
    "https://www.youtube.com/watch?v=" + id;

  previewSection.classList.remove("hidden");

  previewSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// Button click
findButton.addEventListener("click", findVideo);

// Enter key
videoURL.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    findVideo();
  }
});


// ========================================
// VIDEO FILE DOWNLOADER
// ========================================


// ========================================
// VIDEO FILE DOWNLOADER
// ========================================

const downloadButton =
  document.getElementById("downloadButton");

const downloadURL =
  document.getElementById("downloadURL");

const downloadError =
  document.getElementById("downloadError");

function downloadVideo() {
  const value = downloadURL.value.trim();

  downloadError.textContent = "";

  if (!value) {
    downloadError.textContent =
      "Please enter a video URL.";
    return;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== "https:") {
      throw new Error("Invalid URL");
    }

    // Open the direct file URL.
    const link = document.createElement("a");

    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    // Suggest downloading instead of opening.
    link.download = "";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

  } catch {
    downloadError.textContent =
      "Please enter a valid HTTPS video URL.";
  }
}

downloadButton.addEventListener("click", downloadVideo);

downloadURL.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    downloadVideo();
  }
});
