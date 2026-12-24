export interface WatermarkStyle { text: string; color: string; opacity: number; size: number; repeat: boolean }

/** Draw a diagonal watermark. Sizes are relative to the page, so the preview and the export match. */
export function drawWatermark(ctx: CanvasRenderingContext2D, width: number, height: number, { text, color, opacity, size, repeat }: WatermarkStyle) {
  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  if (!lines.length) return;
  const diagonal = Math.hypot(width, height);
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-Math.atan2(height, width));
  ctx.globalAlpha = opacity; ctx.fillStyle = color; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  let font = (Math.min(width, height) * size) / 100;
  const setFont = () => { ctx.font = `700 ${font}px Helvetica, Arial, "Noto Sans", sans-serif`; };
  setFont();
  let widest = Math.max(...lines.map((line) => ctx.measureText(line).width));
  if (!repeat && widest > diagonal * 0.8) { font *= (diagonal * 0.8) / widest; setFont(); widest = diagonal * 0.8; }
  const draw = (x: number, y: number) => lines.forEach((line, i) => ctx.fillText(line, x, y + (i - (lines.length - 1) / 2) * font * 1.25));
  if (!repeat) draw(0, 0);
  else {
    const stepX = widest + font * 3, stepY = font * (lines.length * 1.25 + 3);
    for (let row = -Math.ceil(diagonal / 2 / stepY); row * stepY <= diagonal / 2; row++) {
      // Offset every second row so a crop cannot avoid the text.
      for (let column = -Math.ceil(diagonal / 2 / stepX) - 1; column * stepX <= diagonal / 2 + stepX; column++) draw((column + (row & 1) / 2) * stepX, row * stepY);
    }
  }
  ctx.restore();
}
