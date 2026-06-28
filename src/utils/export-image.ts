/**
 * Export rendered HTML content to a PNG image.
 *
 * Uses html-to-image (same library as Note to RED plugin).
 * Captures the rendered HTML content at its natural dimensions.
 */

import { toBlob } from "html-to-image";

export interface ExportOptions {
  html: string;
  width?: number;
  scale?: number;
  format?: "png" | "jpeg";
  quality?: number;
}

const DEFAULT_WIDTH = 420;
const DEFAULT_SCALE = 2;

export async function exportHtmlToImageBlob(
  options: ExportOptions
): Promise<Blob> {
  const width = options.width || DEFAULT_WIDTH;
  const scale = options.scale || DEFAULT_SCALE;
  const format = options.format || "png";
  const quality = options.quality || 0.95;

  // Create a hidden iframe to render the HTML properly
  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.left = "-9999px";
  iframe.style.top = "0";
  iframe.style.width = `${width}px`;
  iframe.style.height = "0";
  iframe.style.border = "none";
  document.body.appendChild(iframe);

  try {
    const doc = iframe.contentDocument!;
    doc.open();
    doc.write(options.html);
    doc.close();

    // Wait for layout
    await sleep(500);

    // Now use html-to-image on the body element
    const body = doc.body;

    const blob = await toBlob(body, {
      pixelRatio: scale,
      backgroundColor: "#ffffff",
      quality: quality,
    });

    if (!blob) {
      throw new Error("toBlob returned null");
    }

    // If JPEG requested, we need to re-encode
    if (format === "jpeg") {
      const img = await createImageFromBlob(blob);
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);

      return await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("JPEG encoding failed"))),
          "image/jpeg",
          quality
        );
      });
    }

    return blob;
  } finally {
    document.body.removeChild(iframe);
  }
}

/**
 * Copy a PNG blob directly to the system clipboard as an image.
 * Uses the async Clipboard API (navigator.clipboard.write) with
 * a ClipboardItem containing the PNG blob.
 */
export async function copyImageToClipboard(blob: Blob): Promise<boolean> {
  try {
    const item = new ClipboardItem({ "image/png": blob });
    await navigator.clipboard.write([item]);
    return true;
  } catch (err) {
    console.error("Copy image to clipboard failed:", err);
    return false;
  }
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

function createImageFromBlob(blob: Blob): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(blob);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load image from blob"));
    };
    img.src = url;
  });
}
