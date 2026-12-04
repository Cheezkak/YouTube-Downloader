
const videoURL = document.getElementById("videoURL");
const findButton = document.getElementById("findButton");
const error = document.getElementById("error");
const previewSection = document.getElementById("previewSection");
const videoFrame = document.getElementById("videoFrame");
const youtubeLink = document.getElementById("youtubeLink");

function getVideoID(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();

    let id = null;

    if (host === "youtu.be") {
      id = url.pathname.slice(1);
    } else if (
      host === "youtube.com" ||
      host === "www.youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com" ||
      host === "www.youtube-nocookie.com"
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

findButton.addEventListener("click", findVideo);

videoURL.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    findVideo();
  }
});

// Authorized video file links

// Video file downloads

const downloadButton =
  document.getElementById("downloadButton");

const downloadURL =
  document.getElementById("downloadURL");

const downloadError =
  document.getElementById("downloadError");

downloadButton.addEventListener("click", function() {
  const value = downloadURL.value.trim();

  try {
    const url = new URL(value);

    if (url.protocol !== "https:") {
      throw new Error("Invalid URL");
    }

    const link = document.createElement("a");
    link.href = url.href;
    link.download = "";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    downloadError.textContent = "";

  } catch {
    downloadError.textContent =
      "Please enter a valid HTTPS video URL.";
  }
});

    // Open the supplied file in a separate tab.
    window.open(url.href, "_blank", "noopener,noreferrer");

    downloadError.textContent = "";

  } catch {
    downloadError.textContent =
      "Please enter a valid HTTPS video file URL ending in .mp4, .webm, or .mov.";
  }
});

