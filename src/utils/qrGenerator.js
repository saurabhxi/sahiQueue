function hashString(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function isInsideFinder(r, c, size) {
  const inTopLeft = r < 7 && c < 7;
  const inTopRight = r < 7 && c >= size - 7;
  const inBottomLeft = r >= size - 7 && c < 7;
  return inTopLeft || inTopRight || inBottomLeft;
}

function finderBit(r, c) {
  if (r === 0 || r === 6 || c === 0 || c === 6) return true;
  if (r >= 2 && r <= 4 && c >= 2 && c <= 4) return true;
  return false;
}

export function buildQrMatrix(text, size = 21) {
  const matrix = Array.from({ length: size }, () => Array(size).fill(false));
  const seedBase = hashString(text || "SQ-UP-104");

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (r < 7 && c < 7) {
        matrix[r][c] = finderBit(r, c);
      } else if (r < 7 && c >= size - 7) {
        matrix[r][c] = finderBit(r, c - (size - 7));
      } else if (r >= size - 7 && c < 7) {
        matrix[r][c] = finderBit(r - (size - 7), c);
      } else if (
        (r === 7 && c <= 7) ||
        (c === 7 && r <= 7) ||
        (r === 7 && c >= size - 8) ||
        (c === size - 8 && r <= 7) ||
        (r === size - 8 && c <= 7) ||
        (c === 7 && r >= size - 8)
      ) {
        matrix[r][c] = false;
      } else if (r === 6 || c === 6) {
        matrix[r][c] = (r + c) % 2 === 0;
      } else if (!isInsideFinder(r, c, size)) {
        const cellSeed =
          (seedBase ^
            Math.imul(r + 17, 374761393) ^
            Math.imul(c + 31, 668265263)) >>>
          0;
        matrix[r][c] = cellSeed % 100 < 52;
      }
    }
  }

  return matrix;
}

export function formatSlotTime(minutesAhead = 12) {
  const target = new Date(Date.now() + minutesAhead * 60000);
  return target
    .toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
    .toUpperCase();
}

export function analyzeImageSharpness(file) {
  return new Promise((resolve, reject) => {
    const previewUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const maxW = 240;
        const scale = Math.min(1, maxW / img.width);
        const w = Math.max(16, Math.round(img.width * scale));
        const h = Math.max(16, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);

        const { data } = ctx.getImageData(0, 0, w, h);
        const gray = new Float32Array(w * h);

        for (let i = 0; i < w * h; i += 1) {
          const p = i * 4;
          gray[i] = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
        }

        let lapSum = 0;
        let count = 0;
        for (let y = 1; y < h - 1; y += 1) {
          for (let x = 1; x < w - 1; x += 1) {
            const idx = y * w + x;
            const lap = Math.abs(
              4 * gray[idx] -
                gray[idx - 1] -
                gray[idx + 1] -
                gray[idx - w] -
                gray[idx + w],
            );
            lapSum += lap;
            count += 1;
          }
        }

        const avgGradient = count > 0 ? lapSum / count : 0;
        const rawScore = Math.round(
          Math.min(98, Math.max(18, avgGradient * 3.8)),
        );
        const isBlurry = rawScore < 65;

        resolve({
          previewUrl,
          width: img.width,
          height: img.height,
          fileSizeKB: Math.max(1, Math.round(file.size / 1024)),
          score: rawScore,
          isBlurry,
          note: isBlurry
            ? "Image sharpness threshold se kam hai — bright light mein seedha photo retake karein."
            : "Edge contrast achha hai — document readable lag raha hai.",
        });
      } catch (err) {
        URL.revokeObjectURL(previewUrl);
        reject(err);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(previewUrl);
      reject(new Error("Image load nahi ho payi."));
    };

    img.src = previewUrl;
  });
}
