import { LogoDocument } from "@/types/logo";
import { buildLogoSvgString } from "./svg-renderer";

export type ExportFormat = "svg" | "png";

export interface ExportOptions {
  format: ExportFormat;
  size: 512 | 1024 | 2048 | 4096;
  transparent: boolean;
  backgroundColor?: string;
  fileName?: string;
}

function sanitizeFileName(name: string): string {
  const cleaned = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || "logoforge-design";
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function exportLogo(doc: LogoDocument, options: ExportOptions): Promise<void> {
  const baseName = sanitizeFileName(options.fileName || doc.name);
  const overrideBg = options.transparent
    ? null
    : options.backgroundColor || doc.canvas.backgroundColor || "#FFFFFF";

  const svgString = buildLogoSvgString(doc, {
    width: options.size,
    height: options.size,
    overrideBackground: overrideBg,
  });

  if (options.format === "svg") {
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    triggerDownload(blob, `${baseName}.svg`);
    return;
  }

  // Render clean SVG into an offscreen HTML Canvas for crisp high-res PNG export
  const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Failed to render SVG for PNG export."));
      image.src = svgUrl;
    });

    const canvas = document.createElement("canvas");
    canvas.width = options.size;
    canvas.height = options.size;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Could not initialize 2D canvas context.");
    }

    if (!options.transparent) {
      ctx.fillStyle = overrideBg || "#FFFFFF";
      ctx.fillRect(0, 0, options.size, options.size);
    }

    ctx.drawImage(img, 0, 0, options.size, options.size);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Canvas PNG encoding failed."));
        },
        "image/png",
        1.0
      );
    });

    triggerDownload(pngBlob, `${baseName}-${options.size}px.png`);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}
