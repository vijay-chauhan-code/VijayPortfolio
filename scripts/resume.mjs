import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { createCanvas } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const filename = "Vijay_Chauhan_Resume.pdf";
const file = "/resume/" + filename;
const path = "public" + file;
const available = existsSync(path);
const pages = [];
// Reconstruct reading order for the single-column CV, including right-aligned dates.
async function readParagraphs(page) {
  const { items } = await page.getTextContent();
  const lines = [];
  for (const item of items
    .filter((i) => i.str?.trim())
    .sort(
      (a, b) =>
        b.transform[5] - a.transform[5] || a.transform[4] - b.transform[4],
    )) {
    const [, , , , x, y] = item.transform;
    const previous = lines.at(-1);
    if (!previous || Math.abs(previous.y - y) > 2) {
      lines.push({ y, text: item.str, end: x + item.width, size: item.height });
    } else {
      previous.text += (x - previous.end > 1 ? " " : "") + item.str;
      previous.end = x + item.width;
    }
  }
  const paragraphs = [];
  for (const [index, line] of lines.entries()) {
    const previous = lines[index - 1];
    if (previous && previous.y - line.y < line.size * 1.28) {
      const last = paragraphs.length - 1;
      paragraphs[last] +=
        (paragraphs[last].endsWith("-") ? "" : " ") + line.text;
    } else paragraphs.push(line.text);
  }
  return paragraphs;
}
if (available) {
  const data = readFileSync(path);
  const hash = createHash("sha256").update(data).digest("hex").slice(0, 12);
  const task = getDocument({
    data: new Uint8Array(data),
    isEvalSupported: false,
  });
  const doc = await task.promise;
  try {
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const viewport = page.getViewport({
        scale: 1560 / page.getViewport({ scale: 1 }).width,
      });
      const canvas = createCanvas(
        Math.ceil(viewport.width),
        Math.ceil(viewport.height),
      );
      await page.render({
        canvas,
        canvasContext: canvas.getContext("2d"),
        viewport,
      }).promise;
      const src = "/resume/preview-" + n + ".png";
      writeFileSync("public" + src, canvas.toBuffer("image/png"));
      pages.push({
        paragraphs: await readParagraphs(page),
        src: src + "?v=" + hash,
        width: canvas.width,
        height: canvas.height,
      });
    }
  } finally {
    await task.destroy();
  }
}
writeFileSync(
  "lib/resume.generated.json",
  JSON.stringify({ filename, file: available ? file : null, pages }, null, 2) +
    "\n",
);
