"use client";

import { getIconById } from "@/data/icons";
import { IconElement, LogoDocument, LogoElement, ShapeElement, TextElement } from "@/types/logo";

interface LogoSvgPreviewProps {
  document: LogoDocument;
  className?: string;
  forceTransparent?: boolean;
  overrideBackground?: string;
}

function renderShape(el: ShapeElement) {
  const w = Math.max(2, el.width);
  const h = Math.max(2, el.height);
  const hw = w / 2;
  const hh = h / 2;
  const fill = el.fill === "none" ? "none" : el.fill;
  const stroke = el.stroke && el.stroke !== "none" ? el.stroke : "none";
  const sw = el.strokeWidth ?? 0;

  switch (el.shapeKind) {
    case "rect":
      return (
        <rect
          x={-hw}
          y={-hh}
          width={w}
          height={h}
          rx={el.borderRadius ?? 0}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      );
    case "rounded-rect":
      return (
        <rect
          x={-hw}
          y={-hh}
          width={w}
          height={h}
          rx={el.borderRadius ?? Math.min(w, h) * 0.22}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      );
    case "circle":
      return (
        <ellipse
          cx={0}
          cy={0}
          rx={hw}
          ry={hh}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      );
    case "ring": {
      const ringStroke = stroke !== "none" ? stroke : fill;
      const ringWidth = sw > 0 ? sw : Math.max(4, Math.min(w, h) * 0.08);
      return (
        <ellipse
          cx={0}
          cy={0}
          rx={Math.max(2, hw - ringWidth / 2)}
          ry={Math.max(2, hh - ringWidth / 2)}
          fill="none"
          stroke={ringStroke}
          strokeWidth={ringWidth}
        />
      );
    }
    case "triangle":
      return (
        <polygon
          points={`0,${-hh} ${hw},${hh} ${-hw},${hh}`}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
    case "diamond":
      return (
        <polygon
          points={`0,${-hh} ${hw},0 0,${hh} ${-hw},0`}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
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
      return (
        <polygon
          points={pts}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
    }
    case "star": {
      const pts: string[] = [];
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI / 5) * i - Math.PI / 2;
        const rFactor = i % 2 === 0 ? 1 : 0.44;
        pts.push(`${(Math.cos(angle) * hw * rFactor).toFixed(1)},${(Math.sin(angle) * hh * rFactor).toFixed(1)}`);
      }
      return (
        <polygon
          points={pts.join(" ")}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      );
    }
    case "shield": {
      const d = `M 0 ${-hh} L ${hw} ${-hh * 0.65} V ${hh * 0.05} C ${hw} ${hh * 0.58} ${hw * 0.52} ${hh * 0.85} 0 ${hh} C ${-hw * 0.52} ${hh * 0.85} ${-hw} ${hh * 0.58} ${-hw} ${hh * 0.05} V ${-hh * 0.65} Z`;
      return <path d={d} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />;
    }
    case "line": {
      const thickness = Math.max(2, Math.min(h, 24));
      return (
        <rect
          x={-hw}
          y={-thickness / 2}
          width={w}
          height={thickness}
          rx={thickness / 2}
          fill={fill}
        />
      );
    }
    case "arch": {
      const d = `M ${-hw} ${hh} V ${-hh * 0.15} A ${hw} ${hh * 0.85} 0 0 1 ${hw} ${-hh * 0.15} V ${hh} Z`;
      return <path d={d} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />;
    }
  }
}

function renderIcon(el: IconElement) {
  const icon = getIconById(el.iconId);
  if (!icon) return null;
  const sx = el.flipX ? -1 : 1;
  const sy = el.flipY ? -1 : 1;
  const resolvedInner = icon.svgContent.replace(/currentColor/g, el.color);
  return (
    <g transform={`scale(${sx}, ${sy}) translate(${-el.width / 2}, ${-el.height / 2})`}>
      <svg
        x={0}
        y={0}
        width={el.width}
        height={el.height}
        viewBox="0 0 100 100"
        overflow="visible"
        dangerouslySetInnerHTML={{ __html: resolvedInner }}
      />
    </g>
  );
}

function renderText(el: TextElement) {
  const content = el.uppercase ? el.text.toUpperCase() : el.text;
  const anchor =
    el.textAlign === "left" ? "start" : el.textAlign === "right" ? "end" : "middle";
  const xOffset =
    el.textAlign === "left" ? -el.width / 2 : el.textAlign === "right" ? el.width / 2 : 0;

  return (
    <text
      x={xOffset}
      y={0}
      textAnchor={anchor}
      dominantBaseline="central"
      fill={el.color}
      fontFamily={el.fontFamily}
      fontSize={el.fontSize}
      fontWeight={el.fontWeight}
      letterSpacing={el.letterSpacing}
      style={{ userSelect: "none" }}
    >
      {content}
    </text>
  );
}

export function renderSvgElement(el: LogoElement) {
  if (!el.visible) return null;
  return (
    <g
      key={el.id}
      transform={`translate(${el.x}, ${el.y}) rotate(${el.rotation})`}
      opacity={el.opacity}
    >
      {el.type === "shape" && renderShape(el)}
      {el.type === "icon" && renderIcon(el)}
      {el.type === "text" && renderText(el)}
    </g>
  );
}

export function LogoSvgPreview({
  document: doc,
  className = "w-full h-full",
  forceTransparent = false,
  overrideBackground,
}: LogoSvgPreviewProps) {
  const vbWidth = doc.canvas.width || 500;
  const vbHeight = doc.canvas.height || 500;
  const showBg = !forceTransparent && !doc.canvas.transparentBackground;
  const bgColor = overrideBackground ?? doc.canvas.backgroundColor;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${vbWidth} ${vbHeight}`}
      className={className}
      role="img"
      aria-label={doc.name || "Logo preview"}
    >
      {(showBg || overrideBackground) && !forceTransparent && (
        <rect width={vbWidth} height={vbHeight} fill={bgColor} />
      )}
      {doc.elements.map((el) => renderSvgElement(el))}
    </svg>
  );
}
