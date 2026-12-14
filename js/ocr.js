// ==========================================================================
// QUESTION IMAGE UPLOAD, PASTE & IN-BROWSER OCR (TESSERACT.JS)
// ==========================================================================

function cleanOcrText(raw) {
  if (!raw) return "";
  return raw
    .replace(/\r?\n+/g, " ")
    .replace(/\s{2,}/g, " ")
    .replace(/\bR\s*\.?\s*F\.?\b/gi, "R.F.")
    .replace(/\bsq\.?\s*(cm|mm|km|m)\b/gi, "sq $1")
    .replace(/(\d)\s*[x×]\s*(\d)/gi, "$1 x $2")
    .trim();
}

function downscaleImageForOcr(file, maxWidth = 1400) {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      if (img.width <= maxWidth) {
        resolve(file);
        return;
      }
      const scale = maxWidth / img.width;
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => resolve(blob || file), "image/jpeg", 0.9);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}

function initQuestionOcr() {
  const fileInput = document.getElementById("question-image-input");
  const cameraInput = document.getElementById("question-camera-input");
  const btnUpload = document.getElementById("btn-upload-question");
  const btnCamera = document.getElementById("btn-camera-question");
  const dropzone = document.getElementById("ocr-dropzone");
  const previewWrap = document.getElementById("ocr-preview-wrap");
  const previewImg = document.getElementById("ocr-preview-img");
  const statusText = document.getElementById("ocr-status-text");
  const progressBar = document.getElementById("ocr-progress-bar");
  const btnClear = document.getElementById("btn-clear-ocr");
  const problemInput = document.getElementById("user-problem-input");

  if (!fileInput || !btnUpload) return;

  let activeObjectUrl = null;

  function resetPreview() {
    if (activeObjectUrl) {
      URL.revokeObjectURL(activeObjectUrl);
      activeObjectUrl = null;
    }
    if (previewWrap) previewWrap.style.display = "none";
    if (progressBar) progressBar.style.width = "0%";
    fileInput.value = "";
    if (cameraInput) cameraInput.value = "";
  }

  async function processImageFile(file) {
    if (!file || !file.type.startsWith("image/")) return;

    if (activeObjectUrl) URL.revokeObjectURL(activeObjectUrl);
    activeObjectUrl = URL.createObjectURL(file);

    if (previewImg) previewImg.src = activeObjectUrl;
    if (previewWrap) previewWrap.style.display = "flex";
    if (progressBar) progressBar.style.width = "10%";
    if (statusText) statusText.textContent = "Loading OCR engine...";

    if (typeof Tesseract === "undefined") {
      if (statusText) statusText.textContent = "OCR offline — type/edit question below.";
      if (progressBar) progressBar.style.width = "0%";
      return;
    }

    try {
      const optimized = await downscaleImageForOcr(file);
      const result = await Tesseract.recognize(optimized, "eng", {
        logger: (m) => {
          if (m.status === "recognizing text" && typeof m.progress === "number") {
            const pct = Math.round(m.progress * 100);
            if (progressBar) progressBar.style.width = `${pct}%`;
            if (statusText) statusText.textContent = `Scanning question... ${pct}%`;
          } else if (m.status) {
            if (statusText) statusText.textContent = `${m.status}...`;
          }
        }
      });

      const extracted = cleanOcrText(result?.data?.text || "");
      if (!extracted) {
        if (statusText) statusText.textContent = "No text detected — try a clearer crop.";
        return;
      }

      if (progressBar) progressBar.style.width = "100%";
      if (statusText) statusText.textContent = "✓ Extracted! Edit any digit if needed.";
      if (problemInput) {
        problemInput.value = extracted;
        if (typeof parseProblemText === "function") {
          parseProblemText(extracted, true);
        }
      }
      if (window.innerWidth <= 900) {
        const canvasEl = document.getElementById("canvas-container");
        if (canvasEl) canvasEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (err) {
      if (statusText) statusText.textContent = "OCR failed — please type question manually.";
      console.error("OCR error:", err);
    }
  }

  btnUpload.addEventListener("click", () => fileInput.click());
  if (btnCamera && cameraInput) {
    btnCamera.addEventListener("click", () => cameraInput.click());
    cameraInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) processImageFile(file);
    });
  }

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) processImageFile(file);
  });

  if (btnClear) {
    btnClear.addEventListener("click", resetPreview);
  }

  if (dropzone) {
    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("drag-over");
    });
    dropzone.addEventListener("dragleave", () => {
      dropzone.classList.remove("drag-over");
    });
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("drag-over");
      const file = e.dataTransfer?.files?.[0];
      if (file) processImageFile(file);
    });
  }

  // Paste screenshot directly anywhere on page (Ctrl+V)
  document.addEventListener("paste", (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          processImageFile(file);
          break;
        }
      }
    }
  });
}
