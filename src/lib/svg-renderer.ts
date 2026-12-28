import { getIconById } from "@/data/icons";
import { IconElement, LogoDocument, LogoElement, ShapeElement, TextElement } from "@/types/logo";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function renderShapeSvgMarkup(el: ShapeElement): string {
  const w = Math.max(2, el.width);
  const h = Math.max(2, el.height);
  const hw = w / 2;
  const hh = h / 2;
  const fill = el.fill === "none" ? "none" : escapeXml(el.fill);
  const stroke = el.stroke && el.stroke !== "none" ? escapeXml(el.stroke) : "none";
  const sw = el.strokeWidth ?? 0;

  switch (el.shapeKind) {
    case "rect":
      return `<rect x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="${el.borderRadius ?? 0}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
    case "rounded-rect": {
      const rx = el.borderRadius ?? Math.min(w, h) * 0.22;
      return `<rect x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
    }
    case "circle":
      return `<ellipse cx="0" cy="0" rx="${hw}" ry="${hh}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
    case "ring": {
      const ringStroke = stroke !== "none" ? stroke : fill;
      const ringWidth = sw > 0 ? sw : Math.max(4, Math.min(w, h) * 0.08);
      return `<ellipse cx="0" cy="0" rx="${Math.max(2, hw - ringWidth / 2)}" ry="${Math.max(2, hh - ringWidth / 2)}" fill="none" stroke="${ringStroke}" stroke-width="${ringWidth}" />`;
    }
    case "triangle":
      return `<polygon points="0,${-hh} ${hw},${hh} ${-hw},${hh}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
    case "diamond":
      return `<polygon points="0,${-hh} ${hw},0 0,${hh} ${-hw},0" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
    case "hexagon": {
      const pts = [
        [0, -hh],
        [hw, -hh * 0.5],
        [hw, hh * 0.5],
        [0, hh],
        [-hw, hh * 0.5],
        [-hw, -hh * 0.5],
      ]
        .map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`)
        .join(" ");
      return `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
    }
    case "star": {
      const pts: string[] = [];
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI / 5) * i - Math.PI / 2;
        const rFactor = i % 2 === 0 ? 1 : 0.44;
        const px = Math.cos(angle) * hw * rFactor;
        const py = Math.sin(angle) * hh * rFactor;
        pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
      }
      return `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
    }
    case "shield": {
      const d = `M 0 ${-hh} L ${hw} ${-hh * 0.65} V ${hh * 0.05} C ${hw} ${hh * 0.58} ${hw * 0.52} ${hh * 0.85} 0 ${hh} C ${-hw * 0.52} ${hh * 0.85} ${-hw} ${hh * 0.58} ${-hw} ${hh * 0.05} V ${-hh * 0.65} Z`;
      return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
    }
    case "line": {
      const thickness = Math.max(2, Math.min(h, 24));
      return `<rect x="${-hw}" y="${-thickness / 2}" width="${w}" height="${thickness}" rx="${thickness / 2}" fill="${fill}" />`;
    }
    case "arch": {
      const d = `M ${-hw} ${hh} V ${-hh * 0.15} A ${hw} ${hh * 0.85} 0 0 1 ${hw} ${-hh * 0.15} V ${hh} Z`;
      return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
    }
  }
}

function renderIconSvgMarkup(el: IconElement): string {
  const icon = getIconById(el.iconId);
  if (!icon) return "";
  const sx = el.flipX ? -1 : 1;
  const sy = el.flipY ? -1 : 1;
  const resolvedInner = icon.svgContent.replace(/currentColor/g, escapeXml(el.color));
  return `<g transform="scale(${sx}, ${sy}) translate(${-el.width / 2}, ${-el.height / 2})">
    <svg x="0" y="0" width="${el.width}" height="${el.height}" viewBox="0 0 100 100" overflow="visible">
      ${resolvedInner}
    </svg>
  </g>`;
}

function renderTextSvgMarkup(el: TextElement): string {
  const content = el.uppercase ? el.text.toUpperCase() : el.text;
  const anchor =
    el.textAlign === "left" ? "start" : el.textAlign === "right" ? "end" : "middle";
  const xOffset =
    el.textAlign === "left" ? -el.width / 2 : el.textAlign === "right" ? el.width / 2 : 0;

  return `<text x="${xOffset}" y="0" text-anchor="${anchor}" dominant-baseline="central" fill="${escapeXml(
    el.color
  )}" font-family="${escapeXml(el.fontFamily)}" font-size="${el.fontSize}" font-weight="${
    el.fontWeight
  }" letter-spacing="${el.letterSpacing}">${escapeXml(content)}</text>`;
}

export function renderElementSvgMarkup(el: LogoElement): string {
  if (!el.visible) return "";
  let inner = "";
  if (el.type === "shape") inner = renderShapeSvgMarkup(el);
  if (el.type === "icon") inner = renderIconSvgMarkup(el);
  if (el.type === "text") inner = renderTextSvgMarkup(el);

  return `<g transform="translate(${el.x}, ${el.y}) rotate(${el.rotation})" opacity="${el.opacity}">
    ${inner}
  </g>`;
}

export interface SvgBuildOptions {
  width?: number;
  height?: number;
  overrideBackground?: string | null; // null forces transparent
}

export function buildLogoSvgString(doc: LogoDocument, options?: SvgBuildOptions): string {
  const outWidth = options?.width ?? doc.canvas.width;
  const outHeight = options?.height ?? doc.canvas.height;
  const vbWidth = doc.canvas.width || 500;
  const vbHeight = doc.canvas.height || 500;

  let bgRect = "";
  if (options?.overrideBackground !== undefined) {
    if (options.overrideBackground !== null) {
      bgRect = `<rect width="${vbWidth}" height="${vbHeight}" fill="${escapeXml(
        options.overrideBackground
      )}" />`;
    }
  } else if (!doc.canvas.transparentBackground) {
    bgRect = `<rect width="${vbWidth}" height="${vbHeight}" fill="${escapeXml(
      doc.canvas.backgroundColor
    )}" />`;
  }

  const elementsMarkup = doc.elements.map(renderElementSvgMarkup).join("\n  ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${outWidth}" height="${outHeight}" viewBox="0 0 ${vbWidth} ${vbHeight}">
  ${bgRect}
  ${elementsMarkup}
</svg>`;
}
