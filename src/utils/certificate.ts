/** Draws the Layout Lab certificate on a canvas and downloads it as a PNG. */
interface CertificateOptions {
  name: string;
  score?: { correct: number; total: number };
  date?: string;
}

export function drawCertificate(ctx: CanvasRenderingContext2D, W: number, H: number, opts: CertificateOptions): void {
  const { name, score } = opts;
  const date = opts.date || new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  ctx.fillStyle = "#FFF8EF"; ctx.fillRect(0, 0, W, H);
  ["#FF6B4A", "#FFC83D", "#2BB673", "#A897FF"].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect((i * W) / 4, 0, W / 4, 26); });
  ctx.strokeStyle = "#1B1B1F"; ctx.lineWidth = 4; ctx.strokeRect(60, 80, W - 120, H - 140);
  const sg = '"Space Grotesk", system-ui, sans-serif';
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#6E6A66"; ctx.font = '600 26px "JetBrains Mono", monospace'; ctx.fillText("CERTIFICATE OF COMPLETION", W / 2, 220);
  ctx.fillStyle = "#1B1B1F"; ctx.font = `700 110px ${sg}`; ctx.fillText("Layout Lab", W / 2, 350);
  ctx.font = `400 34px ${sg}`; ctx.fillStyle = "#4A4642"; ctx.fillText("This certifies that", W / 2, 450);
  ctx.font = `700 88px ${sg}`; ctx.fillStyle = "#FF6B4A"; ctx.fillText(name.trim() || "CSS Developer", W / 2, 560, W - 260);
  ctx.font = `400 34px ${sg}`; ctx.fillStyle = "#4A4642"; ctx.fillText("completed all six Flexbox and CSS Grid challenge levels", W / 2, 650);
  ctx.textAlign = "left"; ctx.fillStyle = "#1B1B1F"; ctx.font = `700 32px ${sg}`; ctx.fillText("Aâdila Bendahou", 160, 900);
  ctx.fillStyle = "#6E6A66"; ctx.font = `400 24px ${sg}`; ctx.fillText("Creator, Layout Lab", 160, 940);
  ctx.textAlign = "right"; ctx.fillStyle = "#1B1B1F"; ctx.font = `700 32px ${sg}`; ctx.fillText(date, W - 160, 900);
  ctx.fillStyle = "#6E6A66"; ctx.font = `400 24px ${sg}`; ctx.fillText("layoutlab.adilaben.com", W - 160, 940);
  ctx.beginPath(); ctx.arc(W / 2, 900, 80, 0, Math.PI * 2); ctx.fillStyle = "#FFC83D"; ctx.fill(); ctx.lineWidth = 4; ctx.stroke();
  ctx.textAlign = "center"; ctx.fillStyle = "#1B1B1F"; ctx.font = `700 44px ${sg}`; ctx.fillText(score ? `${score.correct}/${score.total}` : "✓", W / 2, 915);
}

export async function downloadCertificate(opts: CertificateOptions): Promise<void> {
  try { await document.fonts?.ready; } catch { /* fonts API missing */ }
  const W = 1600, H = 1130;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  drawCertificate(ctx, W, H, opts);
  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = "layout-lab-certificate.png";
  a.click();
}
