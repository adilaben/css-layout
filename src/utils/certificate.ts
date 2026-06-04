const W = 800;
const H = 600;

function hGrad(ctx: CanvasRenderingContext2D): CanvasGradient {
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, "#4f46e5");
  g.addColorStop(1, "#9333ea");
  return g;
}

function corner(ctx: CanvasRenderingContext2D, x: number, y: number, dx: number, dy: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + dy * 22);
  ctx.lineTo(x, y);
  ctx.lineTo(x + dx * 22, y);
  ctx.stroke();
}

interface CertificateOptions {
  name: string;
  score?: { correct: number; total: number };
}

function drawCertificate(ctx: CanvasRenderingContext2D, opts: CertificateOptions): void {
  const { name, score } = opts;
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";

  // White background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Outer border
  ctx.strokeStyle = "#4f46e5";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, W - 6, H - 6);

  // Inner border
  ctx.strokeStyle = "#c7d2fe";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(14, 14, W - 28, H - 28);

  // Top & bottom gradient bars
  ctx.fillStyle = hGrad(ctx);
  ctx.fillRect(3, 3, W - 6, 6);
  ctx.fillStyle = hGrad(ctx);
  ctx.fillRect(3, H - 9, W - 6, 6);

  // Corner brackets
  ctx.strokeStyle = "#6366f1";
  ctx.lineWidth = 2;
  corner(ctx, 26, 26, 1, 1);
  corner(ctx, W - 26, 26, -1, 1);
  corner(ctx, 26, H - 26, 1, -1);
  corner(ctx, W - 26, H - 26, -1, -1);

  // Title
  ctx.fillStyle = "#4f46e5";
  ctx.font = "bold 48px Georgia, 'Times New Roman', serif";
  ctx.fillText("LAYOUT LAB", W / 2, 90);

  // Subtitle
  ctx.fillStyle = "#7c3aed";
  ctx.font = "italic 20px Georgia, 'Times New Roman', serif";
  ctx.fillText("Certificate of Completion", W / 2, 132);

  // Divider
  ctx.fillStyle = hGrad(ctx);
  ctx.fillRect(180, 152, 440, 2);

  // "Presented to"
  ctx.fillStyle = "#9ca3af";
  ctx.font = "14px Georgia, 'Times New Roman', serif";
  ctx.fillText("Presented to", W / 2, 178);

  // Recipient name
  ctx.fillStyle = "#111827";
  ctx.font = "bold 32px Georgia, 'Times New Roman', serif";
  ctx.fillText(name || "CSS Developer", W / 2, 218);

  // Score line (if provided)
  if (score) {
    const pct = Math.round((score.correct / score.total) * 100);
    ctx.fillStyle = "#6366f1";
    ctx.font = "italic 15px Georgia, 'Times New Roman', serif";
    ctx.fillText(
      `with a score of ${score.correct}/${score.total} (${pct}%)`,
      W / 2,
      250
    );
  }

  // Second divider
  ctx.fillStyle = "#e5e7eb";
  ctx.fillRect(180, score ? 270 : 242, 440, 1);

  const bodyY = score ? 298 : 270;

  // Body text
  ctx.fillStyle = "#6b7280";
  ctx.font = "15px Georgia, 'Times New Roman', serif";
  ctx.fillText("for successfully completing", W / 2, bodyY);

  ctx.fillStyle = "#111827";
  ctx.font = "bold 24px Georgia, 'Times New Roman', serif";
  ctx.fillText("All CSS Layout Challenges", W / 2, bodyY + 34);

  ctx.fillStyle = "#4b5563";
  ctx.font = "14px Georgia, 'Times New Roman', serif";
  ctx.fillText("Flexbox  ·  CSS Grid   ·   Beginner to Advanced", W / 2, bodyY + 64);

  // Date
  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  ctx.fillStyle = "#9ca3af";
  ctx.font = "13px Georgia, 'Times New Roman', serif";
  ctx.fillText(`Awarded on ${date}`, W / 2, bodyY + 94);

  // Seal position
  const cx = W / 2;
  const cy = bodyY + 160;
  const r = 48;

  // Seal glow
  const glow = ctx.createRadialGradient(cx, cy, r - 8, cx, cy, r + 24);
  glow.addColorStop(0, "rgba(99,102,241,0.18)");
  glow.addColorStop(1, "rgba(99,102,241,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 24, 0, Math.PI * 2);
  ctx.fill();

  // Seal body
  const sealGrad = ctx.createRadialGradient(cx - 12, cy - 12, 4, cx, cy, r);
  sealGrad.addColorStop(0, "#6366f1");
  sealGrad.addColorStop(1, "#7c3aed");
  ctx.fillStyle = sealGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // Seal inner ring
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 5, 0, Math.PI * 2);
  ctx.stroke();

  // Seal text
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 24px Arial, sans-serif";
  ctx.fillText("★", cx, cy - 10);
  ctx.font = "bold 9px Arial, sans-serif";
  ctx.fillText("CERTIFIED", cx, cy + 11);
  ctx.font = "8px Arial, sans-serif";
  ctx.fillText("LAYOUT LAB", cx, cy + 25);

  // Footer
  ctx.fillStyle = "#d1d5db";
  ctx.font = "12px Arial, sans-serif";
  ctx.fillText("layoutlab.adilaben.com", W / 2, H - 24);
}

export function downloadCertificate(opts: CertificateOptions): void {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  drawCertificate(ctx, opts);
  const link = document.createElement("a");
  link.download = "layout-lab-certificate.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}
