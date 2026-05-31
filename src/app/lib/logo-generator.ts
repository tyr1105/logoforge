export type Industry = '科技' | '餐饮' | '教育' | '电商' | '健康' | '金融' | '时尚' | '旅游' | '娱乐' | '其他';
export type LogoStyle = '现代简约' | '经典商务' | '趣味可爱' | '科技未来' | '文艺手写';

export interface ColorPalette {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  text: string;
}

export const COLOR_PALETTES: ColorPalette[] = [
  { name: '紫蓝渐变', primary: '#8b5cf6', secondary: '#3b82f6', accent: '#06b6d4', bg: '#1e1b4b', text: '#ffffff' },
  { name: '热力橙红', primary: '#f97316', secondary: '#ef4444', accent: '#fbbf24', bg: '#431407', text: '#ffffff' },
  { name: '翡翠绿意', primary: '#10b981', secondary: '#06b6d4', accent: '#34d399', bg: '#022c22', text: '#ffffff' },
  { name: '深海蓝调', primary: '#2563eb', secondary: '#7c3aed', accent: '#60a5fa', bg: '#0c1445', text: '#ffffff' },
  { name: '玫瑰金粉', primary: '#ec4899', secondary: '#f472b6', accent: '#fbbf24', bg: '#500724', text: '#ffffff' },
  { name: '暗夜黑金', primary: '#fbbf24', secondary: '#f59e0b', accent: '#d97706', bg: '#0a0a0a', text: '#ffffff' },
];

export const INDUSTRIES: Industry[] = ['科技', '餐饮', '教育', '电商', '健康', '金融', '时尚', '旅游', '娱乐', '其他'];
export const STYLES: LogoStyle[] = ['现代简约', '经典商务', '趣味可爱', '科技未来', '文艺手写'];

export type LayoutPattern = 'icon-left-text' | 'icon-above-text' | 'text-only-styled' | 'badge-style' | 'lettermark' | 'monogram';

export const LAYOUT_PATTERNS: LayoutPattern[] = [
  'icon-left-text',
  'icon-above-text',
  'text-only-styled',
  'badge-style',
  'lettermark',
  'monogram',
];

export interface LogoConfig {
  brandName: string;
  slogan?: string;
  industry: Industry;
  style: LogoStyle;
  palette: ColorPalette;
  layout: LayoutPattern;
  fontSize: number;
  iconSize: number;
  spacing: number;
}

export interface GeneratedLogo {
  id: number;
  config: LogoConfig;
  canvas?: HTMLCanvasElement;
}

function getIndustryIconShapes(industry: Industry): ((ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) => void)[] {
  switch (industry) {
    case '科技':
      return [drawCircuitIcon, drawHexagonIcon, drawDataNodeIcon];
    case '餐饮':
      return [drawCupIcon, drawForkIcon, drawFlameIcon];
    case '教育':
      return [drawBookIcon, drawGraduationIcon, drawLightIcon];
    case '电商':
      return [drawCartIcon, drawBoxIcon, drawBagIcon];
    case '健康':
      return [drawHeartIcon, drawCrossIcon, drawLeafIcon];
    case '金融':
      return [drawChartIcon, drawCoinIcon, drawShieldIcon];
    case '时尚':
      return [drawDiamondIcon, drawStarIcon, drawCrownIcon];
    case '旅游':
      return [drawPlaneIcon, drawMountainIcon, drawGlobeIcon];
    case '娱乐':
      return [drawPlayIcon, drawMusicIcon, drawClapperIcon];
    default:
      return [drawHexagonIcon, drawStarIcon, drawDiamondIcon];
  }
}

function getStyleFont(style: LogoStyle): string {
  switch (style) {
    case '现代简约': return 'system-ui, -apple-system, sans-serif';
    case '经典商务': return 'Georgia, "Times New Roman", serif';
    case '趣味可爱': return '"Comic Sans MS", "Marker Felt", sans-serif';
    case '科技未来': return '"Courier New", monospace';
    case '文艺手写': return '"Brush Script MT", "Segoe Script", cursive';
    default: return 'system-ui, sans-serif';
  }
}

function getStyleFontWeight(style: LogoStyle): string {
  switch (style) {
    case '现代简约': return '700';
    case '经典商务': return '700';
    case '趣味可爱': return '600';
    case '科技未来': return '400';
    case '文艺手写': return '400';
    default: return '600';
  }
}

// Icon drawing functions
function drawCircuitIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 15);
  ctx.beginPath();
  ctx.arc(x, y, s * 0.4, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(angle) * s * 0.4, y + Math.sin(angle) * s * 0.4);
    ctx.lineTo(x + Math.cos(angle) * s * 0.7, y + Math.sin(angle) * s * 0.7);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + Math.cos(angle) * s * 0.75, y + Math.sin(angle) * s * 0.75, s * 0.06, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
}

function drawHexagonIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 - Math.PI / 6;
    const px = x + Math.cos(angle) * s * 0.45;
    const py = y + Math.sin(angle) * s * 0.45;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.2;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  ctx.stroke();
}

function drawDataNodeIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  const nodes = [
    [0, -0.35], [-0.3, 0.15], [0.3, 0.15], [0, 0.35], [-0.3, -0.15], [0.3, -0.15]
  ];
  nodes.forEach(([nx, ny]) => {
    ctx.beginPath();
    ctx.arc(x + nx * s, y + ny * s, s * 0.08, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 20);
  ctx.globalAlpha = 0.5;
  for (let i = 0; i < nodes.length - 1; i++) {
    ctx.beginPath();
    ctx.moveTo(x + nodes[i][0] * s, y + nodes[i][1] * s);
    ctx.lineTo(x + nodes[i + 1][0] * s, y + nodes[i + 1][1] * s);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawCupIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.25, y - s * 0.2);
  ctx.lineTo(x - s * 0.2, y + s * 0.3);
  ctx.lineTo(x + s * 0.2, y + s * 0.3);
  ctx.lineTo(x + s * 0.25, y - s * 0.2);
  ctx.stroke();
  // steam
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * s * 0.1, y - s * 0.2);
    ctx.quadraticCurveTo(x + i * s * 0.1 + s * 0.05, y - s * 0.35, x + i * s * 0.1, y - s * 0.45);
    ctx.stroke();
  }
}

function drawForkIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 14);
  // Circle plate
  ctx.beginPath();
  ctx.arc(x, y, s * 0.4, 0, Math.PI * 2);
  ctx.stroke();
  // Inner circle
  ctx.beginPath();
  ctx.arc(x, y, s * 0.25, 0, Math.PI * 2);
  ctx.stroke();
}

function drawFlameIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.45);
  ctx.quadraticCurveTo(x + s * 0.3, y - s * 0.1, x + s * 0.15, y + s * 0.2);
  ctx.quadraticCurveTo(x + s * 0.05, y + s * 0.4, x, y + s * 0.3);
  ctx.quadraticCurveTo(x - s * 0.05, y + s * 0.4, x - s * 0.15, y + s * 0.2);
  ctx.quadraticCurveTo(x - s * 0.3, y - s * 0.1, x, y - s * 0.45);
  ctx.fill();
}

function drawBookIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.35);
  ctx.lineTo(x - s * 0.3, y - s * 0.25);
  ctx.lineTo(x - s * 0.3, y + s * 0.3);
  ctx.lineTo(x, y + s * 0.2);
  ctx.lineTo(x + s * 0.3, y + s * 0.3);
  ctx.lineTo(x + s * 0.3, y - s * 0.25);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.35);
  ctx.lineTo(x, y + s * 0.2);
  ctx.stroke();
}

function drawGraduationIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  // cap top
  ctx.beginPath();
  ctx.moveTo(x - s * 0.4, y - s * 0.1);
  ctx.lineTo(x, y - s * 0.35);
  ctx.lineTo(x + s * 0.4, y - s * 0.1);
  ctx.lineTo(x, y + s * 0.05);
  ctx.closePath();
  ctx.fill();
  // stem
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.05);
  ctx.lineTo(x, y + s * 0.35);
  ctx.stroke();
  // tassel
  ctx.beginPath();
  ctx.moveTo(x + s * 0.4, y - s * 0.1);
  ctx.lineTo(x + s * 0.4, y + s * 0.15);
  ctx.stroke();
}

function drawLightIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 14);
  ctx.beginPath();
  ctx.arc(x, y - s * 0.1, s * 0.25, Math.PI * 0.8, Math.PI * 0.2);
  ctx.lineTo(x + s * 0.1, y + s * 0.2);
  ctx.lineTo(x - s * 0.1, y + s * 0.2);
  ctx.closePath();
  ctx.stroke();
  // rays
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(angle) * s * 0.35, y - s * 0.1 + Math.sin(angle) * s * 0.35);
    ctx.lineTo(x + Math.cos(angle) * s * 0.5, y - s * 0.1 + Math.sin(angle) * s * 0.5);
    ctx.stroke();
  }
}

function drawCartIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.4, y - s * 0.3);
  ctx.lineTo(x - s * 0.2, y - s * 0.3);
  ctx.lineTo(x - s * 0.1, y + s * 0.15);
  ctx.lineTo(x + s * 0.35, y + s * 0.15);
  ctx.lineTo(x + s * 0.4, y - s * 0.15);
  ctx.lineTo(x - s * 0.05, y - s * 0.15);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x - s * 0.05, y + s * 0.35, s * 0.07, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + s * 0.25, y + s * 0.35, s * 0.07, 0, Math.PI * 2);
  ctx.stroke();
}

function drawBoxIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  // 3D box
  ctx.beginPath();
  ctx.rect(x - s * 0.3, y - s * 0.15, s * 0.6, s * 0.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - s * 0.3, y - s * 0.15);
  ctx.lineTo(x - s * 0.1, y - s * 0.35);
  ctx.lineTo(x + s * 0.5, y - s * 0.35);
  ctx.lineTo(x + s * 0.3, y - s * 0.15);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + s * 0.3, y - s * 0.15);
  ctx.lineTo(x + s * 0.3, y + s * 0.35);
  ctx.stroke();
}

function drawBagIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.25, y - s * 0.1);
  ctx.quadraticCurveTo(x - s * 0.3, y + s * 0.4, x, y + s * 0.4);
  ctx.quadraticCurveTo(x + s * 0.3, y + s * 0.4, x + s * 0.25, y - s * 0.1);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - s * 0.15, y - s * 0.1);
  ctx.quadraticCurveTo(x, y - s * 0.35, x + s * 0.15, y - s * 0.1);
  ctx.stroke();
}

function drawHeartIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.3);
  ctx.bezierCurveTo(x - s * 0.5, y - s * 0.1, x - s * 0.25, y - s * 0.45, x, y - s * 0.15);
  ctx.bezierCurveTo(x + s * 0.25, y - s * 0.45, x + s * 0.5, y - s * 0.1, x, y + s * 0.3);
  ctx.fill();
}

function drawCrossIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  const t = s * 0.12;
  ctx.fillRect(x - t, y - s * 0.35, t * 2, s * 0.7);
  ctx.fillRect(x - s * 0.35, y - t, s * 0.7, t * 2);
}

function drawLeafIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(1, s / 14);
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.35);
  ctx.quadraticCurveTo(x - s * 0.4, y, x, y - s * 0.4);
  ctx.quadraticCurveTo(x + s * 0.4, y, x, y + s * 0.35);
  ctx.globalAlpha = 0.3;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.35);
  ctx.lineTo(x, y - s * 0.3);
  ctx.stroke();
}

function drawChartIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  const bars = [-0.25, -0.08, 0.08, 0.25];
  const heights = [0.15, 0.3, 0.2, 0.4];
  bars.forEach((bx, i) => {
    ctx.fillRect(x + bx * s - s * 0.04, y + s * 0.3 - heights[i] * s, s * 0.08, heights[i] * s);
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 16);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.35, y + s * 0.3);
  ctx.lineTo(x + s * 0.35, y + s * 0.3);
  ctx.stroke();
}

function drawCoinIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  ctx.beginPath();
  ctx.arc(x, y, s * 0.35, 0, Math.PI * 2);
  ctx.globalAlpha = 0.15;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.stroke();
  ctx.font = `bold ${s * 0.35}px system-ui`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('¥', x, y);
}

function drawShieldIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.4);
  ctx.lineTo(x + s * 0.3, y - s * 0.2);
  ctx.lineTo(x + s * 0.3, y + s * 0.1);
  ctx.quadraticCurveTo(x + s * 0.2, y + s * 0.35, x, y + s * 0.45);
  ctx.quadraticCurveTo(x - s * 0.2, y + s * 0.35, x - s * 0.3, y + s * 0.1);
  ctx.lineTo(x - s * 0.3, y - s * 0.2);
  ctx.closePath();
  ctx.globalAlpha = 0.15;
  ctx.fillStyle = color;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.stroke();
}

function drawDiamondIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.4);
  ctx.lineTo(x + s * 0.3, y - s * 0.1);
  ctx.lineTo(x, y + s * 0.4);
  ctx.lineTo(x - s * 0.3, y - s * 0.1);
  ctx.closePath();
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = color;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.stroke();
}

function drawStarIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const outerAngle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const innerAngle = outerAngle + Math.PI / 5;
    if (i === 0) ctx.moveTo(x + Math.cos(outerAngle) * s * 0.4, y + Math.sin(outerAngle) * s * 0.4);
    else ctx.lineTo(x + Math.cos(outerAngle) * s * 0.4, y + Math.sin(outerAngle) * s * 0.4);
    ctx.lineTo(x + Math.cos(innerAngle) * s * 0.18, y + Math.sin(innerAngle) * s * 0.18);
  }
  ctx.closePath();
  ctx.fill();
}

function drawCrownIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.35, y + s * 0.2);
  ctx.lineTo(x - s * 0.35, y - s * 0.1);
  ctx.lineTo(x - s * 0.15, y + s * 0.05);
  ctx.lineTo(x, y - s * 0.3);
  ctx.lineTo(x + s * 0.15, y + s * 0.05);
  ctx.lineTo(x + s * 0.35, y - s * 0.1);
  ctx.lineTo(x + s * 0.35, y + s * 0.2);
  ctx.closePath();
  ctx.fill();
}

function drawPlaneIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  ctx.beginPath();
  ctx.arc(x, y, s * 0.35, 0, Math.PI * 2);
  ctx.stroke();
  // simple plane shape
  ctx.beginPath();
  ctx.moveTo(x - s * 0.25, y + s * 0.05);
  ctx.lineTo(x + s * 0.2, y + s * 0.05);
  ctx.lineTo(x + s * 0.3, y);
  ctx.lineTo(x + s * 0.2, y - s * 0.05);
  ctx.lineTo(x - s * 0.1, y - s * 0.05);
  ctx.lineTo(x - s * 0.25, y - s * 0.2);
  ctx.lineTo(x - s * 0.3, y - s * 0.15);
  ctx.lineTo(x - s * 0.15, y - s * 0.05);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawMountainIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.4, y + s * 0.3);
  ctx.lineTo(x - s * 0.1, y - s * 0.2);
  ctx.lineTo(x, y - s * 0.05);
  ctx.lineTo(x + s * 0.1, y - s * 0.35);
  ctx.lineTo(x + s * 0.4, y + s * 0.3);
  ctx.closePath();
  ctx.globalAlpha = 0.3;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  ctx.stroke();
}

function drawGlobeIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 14);
  ctx.beginPath();
  ctx.arc(x, y, s * 0.35, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x, y, s * 0.15, s * 0.35, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - s * 0.35, y);
  ctx.lineTo(x + s * 0.35, y);
  ctx.stroke();
}

function drawPlayIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, s * 0.4, 0, Math.PI * 2);
  ctx.globalAlpha = 0.15;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.12, y - s * 0.2);
  ctx.lineTo(x + s * 0.25, y);
  ctx.lineTo(x - s * 0.12, y + s * 0.2);
  ctx.closePath();
  ctx.fill();
}

function drawMusicIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 14);
  ctx.beginPath();
  ctx.ellipse(x - s * 0.12, y + s * 0.2, s * 0.12, s * 0.08, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.15);
  ctx.lineTo(x, y - s * 0.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.3);
  ctx.quadraticCurveTo(x + s * 0.25, y - s * 0.25, x + s * 0.15, y - s * 0.1);
  ctx.stroke();
}

function drawClapperIcon(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(x - s * 0.3, y - s * 0.05, s * 0.6, s * 0.4);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, s / 12);
  ctx.beginPath();
  ctx.moveTo(x - s * 0.3, y - s * 0.05);
  ctx.lineTo(x + s * 0.1, y - s * 0.35);
  ctx.lineTo(x + s * 0.3, y - s * 0.15);
  ctx.stroke();
  // clapper lines
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(x - s * 0.25 + i * s * 0.12, y - s * 0.05);
    ctx.lineTo(x - s * 0.15 + i * s * 0.12, y - s * 0.35 + i * s * 0.08);
    ctx.stroke();
  }
}

// Decorative element functions
function addDecorativeDots(ctx: CanvasRenderingContext2D, w: number, h: number, color: string, style: LogoStyle) {
  if (style === '经典商务') return;
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = color;
  const spacing = style === '科技未来' ? 15 : 20;
  for (let x = 0; x < w; x += spacing) {
    for (let y = 0; y < h; y += spacing) {
      ctx.beginPath();
      ctx.arc(x, y, 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

function addDecorativeLine(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, color: string, style: LogoStyle) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.4;
  if (style === '科技未来') {
    ctx.setLineDash([4, 4]);
  } else if (style === '趣味可爱') {
    ctx.setLineDash([2, 3]);
  } else {
    ctx.setLineDash([]);
  }
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + width, y);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
}

export function renderLogo(canvas: HTMLCanvasElement, config: LogoConfig): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const { brandName, slogan, industry, style, palette, layout, fontSize, iconSize, spacing } = config;

  // Clear
  ctx.clearRect(0, 0, w, h);

  // Background
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, w, h);

  // Add decorative background
  addDecorativeDots(ctx, w, h, palette.primary, style);

  const fontFamily = getStyleFont(style);
  const fontWeight = getStyleFontWeight(style);

  const iconShapes = getIndustryIconShapes(industry);
  const iconFn = iconShapes[0];

  // Calculate icon size
  const iSize = iconSize * (w / 400);

  switch (layout) {
    case 'icon-left-text': {
      const iconX = w * 0.22;
      const textX = w * 0.48;
      const textCenterY = slogan ? h * 0.42 : h * 0.5;

      iconFn(ctx, iconX, textCenterY, iSize, palette.primary);
      addDecorativeLine(ctx, textX - spacing - 5, textCenterY - iSize * 0.5, 2, palette.accent, style);

      ctx.fillStyle = palette.text;
      ctx.font = `${fontWeight} ${fontSize * (w / 400)}px ${fontFamily}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(brandName, textX, textCenterY);

      if (slogan) {
        ctx.fillStyle = palette.secondary;
        ctx.font = `400 ${(fontSize * 0.35) * (w / 400)}px ${fontFamily}`;
        ctx.fillText(slogan, textX, textCenterY + fontSize * (w / 400) * 0.6 + spacing);
      }
      break;
    }
    case 'icon-above-text': {
      const iconY = slogan ? h * 0.32 : h * 0.35;
      const textY = iconY + iSize * 0.6 + spacing + fontSize * (w / 400) * 0.3;

      iconFn(ctx, w * 0.5, iconY, iSize, palette.primary);

      ctx.fillStyle = palette.text;
      ctx.font = `${fontWeight} ${fontSize * (w / 400)}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(brandName, w * 0.5, textY);

      if (slogan) {
        ctx.fillStyle = palette.secondary;
        ctx.font = `400 ${(fontSize * 0.35) * (w / 400)}px ${fontFamily}`;
        ctx.fillText(slogan, w * 0.5, textY + fontSize * (w / 400) * 0.55 + spacing * 0.5);
      }
      break;
    }
    case 'text-only-styled': {
      const textY = slogan ? h * 0.4 : h * 0.5;
      const fSize = fontSize * 1.3 * (w / 400);

      // Decorative accent line above
      addDecorativeLine(ctx, w * 0.3, textY - fSize * 0.7, w * 0.4, palette.accent, style);

      ctx.fillStyle = palette.text;
      ctx.font = `${fontWeight} ${fSize}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(brandName, w * 0.5, textY);

      if (slogan) {
        ctx.fillStyle = palette.secondary;
        ctx.font = `400 ${(fontSize * 0.4) * (w / 400)}px ${fontFamily}`;
        ctx.fillText(slogan, w * 0.5, textY + fSize * 0.55 + spacing * 0.5);
      }

      // Decorative accent line below
      addDecorativeLine(ctx, w * 0.3, textY + fSize * (slogan ? 1.2 : 0.7), w * 0.4, palette.primary, style);
      break;
    }
    case 'badge-style': {
      // Circular/rounded badge
      const centerX = w * 0.5;
      const centerY = slogan ? h * 0.42 : h * 0.5;
      const radius = Math.min(w, h) * 0.35;

      // Badge shape
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = palette.primary;
      ctx.lineWidth = Math.max(1, (w / 400) * 3);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 0.88, 0, Math.PI * 2);
      ctx.strokeStyle = palette.secondary;
      ctx.lineWidth = Math.max(1, (w / 400) * 1.5);
      ctx.stroke();

      // Icon at top
      iconFn(ctx, centerX, centerY - radius * 0.3, iSize * 0.7, palette.accent);

      // Brand name
      ctx.fillStyle = palette.text;
      ctx.font = `${fontWeight} ${fontSize * 0.9 * (w / 400)}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(brandName, centerX, centerY + radius * 0.15);

      if (slogan) {
        ctx.fillStyle = palette.secondary;
        ctx.font = `400 ${(fontSize * 0.3) * (w / 400)}px ${fontFamily}`;
        ctx.fillText(slogan, centerX, centerY + radius * 0.45);
      }
      break;
    }
    case 'lettermark': {
      const textY = slogan ? h * 0.38 : h * 0.5;
      const firstLetter = brandName.charAt(0).toUpperCase();
      const letterSize = fontSize * 3 * (w / 400);

      // Large background letter
      ctx.fillStyle = palette.primary;
      ctx.globalAlpha = 0.15;
      ctx.font = `900 ${letterSize * 1.5}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(firstLetter, w * 0.5, textY);
      ctx.globalAlpha = 1;

      // Icon overlay
      iconFn(ctx, w * 0.5, textY, iSize * 1.2, palette.accent);

      // Brand name below
      ctx.fillStyle = palette.text;
      ctx.font = `${fontWeight} ${fontSize * (w / 400)}px ${fontFamily}`;
      ctx.fillText(brandName, w * 0.5, textY + letterSize * 0.55 + spacing);

      if (slogan) {
        ctx.fillStyle = palette.secondary;
        ctx.font = `400 ${(fontSize * 0.35) * (w / 400)}px ${fontFamily}`;
        ctx.fillText(slogan, w * 0.5, textY + letterSize * 0.55 + fontSize * (w / 400) + spacing * 1.5);
      }
      break;
    }
    case 'monogram': {
      const textY = slogan ? h * 0.38 : h * 0.48;
      const letters = brandName.slice(0, 2).toUpperCase();
      const monoSize = fontSize * 2.2 * (w / 400);

      // Monogram circle
      ctx.beginPath();
      ctx.arc(w * 0.5, textY, monoSize * 0.75, 0, Math.PI * 2);
      ctx.fillStyle = palette.primary;
      ctx.globalAlpha = 0.2;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = palette.primary;
      ctx.lineWidth = Math.max(1, (w / 400) * 2.5);
      ctx.stroke();

      // Letters
      ctx.fillStyle = palette.text;
      ctx.font = `${fontWeight} ${monoSize}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(letters, w * 0.5, textY);

      // Full brand name below
      ctx.fillStyle = palette.secondary;
      ctx.font = `500 ${fontSize * 0.6 * (w / 400)}px ${fontFamily}`;
      ctx.letterSpacing = `${spacing * 2}px`;
      ctx.fillText(brandName, w * 0.5, textY + monoSize * 0.8 + spacing);

      if (slogan) {
        ctx.fillStyle = palette.secondary;
        ctx.globalAlpha = 0.7;
        ctx.font = `400 ${(fontSize * 0.32) * (w / 400)}px ${fontFamily}`;
        ctx.fillText(slogan, w * 0.5, textY + monoSize * 0.8 + fontSize * (w / 400) + spacing * 2);
        ctx.globalAlpha = 1;
      }
      break;
    }
  }
}

export function generateLogoVariations(
  brandName: string,
  industry: Industry,
  style: LogoStyle,
  palette: ColorPalette,
  slogan?: string,
): LogoConfig[] {
  return LAYOUT_PATTERNS.map((layout, idx) => ({
    brandName,
    slogan,
    industry,
    style,
    palette,
    layout,
    fontSize: 36,
    iconSize: 45,
    spacing: 8,
  }));
}
