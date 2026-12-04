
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

const downloadButton =
  document.getElementById("downloadButton");

const downloadURL =
  document.getElementById("downloadURL");

const downloadError =
  document.getElementById("downloadError");

// Download supplied video URL
async function downloadVideo() {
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

    downloadButton.disabled = true;
    downloadButton.textContent = "Downloading...";

    // Fetch the supplied video file.
    const response = await fetch(url.href);

    if (!response.ok) {
      throw new Error("Download failed");
    }

    // Convert response into a downloadable file.
    const blob = await response.blob();

    const blobURL = URL.createObjectURL(blob);

    // Create temporary download link.
    const link = document.createElement("a");

    link.href = blobURL;
    link.download =
      url.pathname.split("/").pop() || "video";

    document.body.appendChild(link);

    link.click();

    // Clean up.
    document.body.removeChild(link);

    setTimeout(function() {
      URL.revokeObjectURL(blobURL);
    }, 1000);

  } catch (err) {
    downloadError.textContent =
      "Download failed. The video host may block downloads or cross-origin requests.";

  } finally {
    downloadButton.disabled = false;
    downloadButton.textContent = "Download Video";
  }
}

// Download button click
downloadButton.addEventListener("click", downloadVideo);

// Enter key
downloadURL.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    downloadVideo();
  }
});
