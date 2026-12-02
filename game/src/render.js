// Drawing only: the garden's state and the current screen in, pixels out. The 1280x720 garden
// is scaled to fit the window and centred, the margin filled with the backdrop colour. Flat
// rectangles and circles, canvas text for the HUD and the panels. Text that holds a number is
// rebuilt only when the number changes, so a frame allocates nothing.
import {
  BED, BED_COLS, BED_ROWS, CROPS, FIELD, FONT, PALETTE, PLOT, SEASONS,
  SEASON_DAYS, STAGE_NAMES,
} from './config.js';
import {
  STAGE_FLOWER, STAGE_LEAF, STAGE_MATURE, STAGE_SEED, STAGE_SPROUT,
  stageOf,
} from './garden.js';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  let scale = 1;
  let lastHud = '';

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
  }

  function clear() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = PALETTE.backdrop;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const ox = (canvas.width - FIELD.width * scale) / 2;
    const oy = (canvas.height - FIELD.height * scale) / 2;
    ctx.setTransform(scale, 0, 0, scale, ox, oy);
  }

  function drawBeds(garden, cursor) {
    for (let row = 0; row < BED_ROWS; row += 1) {
      for (let col = 0; col < BED_COLS; col += 1) {
        const x = BED.pad + col * (BED_W + BED.gap);
        const y = BED.pad + row * (BED_H + BED.gap);
        const bed = garden.beds[col + row * BED_COLS];
        ctx.fillStyle = bed.moisture > 0.5 ? PALETTE.soilWet : PALETTE.soil;
        ctx.fillRect(x, y, BED_W, BED_H);
        ctx.strokeStyle = PALETTE.bedEdge;
        ctx.strokeRect(x + 0.5, y + 0.5, BED_W - 1, BED_H - 1);
        if (cursor.col === col && cursor.row === row) {
          ctx.strokeStyle = PALETTE.accent;
          ctx.lineWidth = 3;
          ctx.strokeRect(x + 2, y + 2, BED_W - 4, BED_H - 4);
          ctx.lineWidth = 1;
        }
        if (bed.crop) drawCrop(bed, x, y);
      }
    }
  }

  function drawCrop(bed, x, y) {
    const stage = stageOf(bed.growth);
    const cx = x + BED_W / 2;
    const cy = y + BED_H / 2;
    const crop = CROPS[bed.crop];
    if (stage === STAGE_SEED) {
      ctx.fillStyle = PALETTE.bedEdge;
      ctx.fillRect(cx - 3, cy - 3, 6, 6);
    } else if (stage === STAGE_SPROUT) {
      ctx.fillStyle = PALETTE.sprout;
      ctx.fillRect(cx - 2, cy - 8, 4, 12);
    } else if (stage === STAGE_LEAF) {
      ctx.fillStyle = PALETTE.leaf;
      ctx.fillRect(cx - 2, cy - 14, 4, 18);
      ctx.fillRect(cx - 10, cy - 10, 8, 4);
      ctx.fillRect(cx + 2, cy - 10, 8, 4);
    } else {
      ctx.fillStyle = stage === STAGE_FLOWER ? PALETTE.flower : crop.color;
      ctx.beginPath();
      ctx.arc(cx, cy - 12, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.leaf;
      ctx.fillRect(cx - 2, cy - 6, 4, 14);
    }
  }

  function drawHud(garden) {
    const hud = `${SEASONS[garden.season]} day ${garden.day + 1}  gold ${garden.gold}  seeds ${garden.seeds}  water ${garden.water}`;
    if (hud !== lastHud) {
      lastHud = hud;
      ctx.font = FONT;
    }
    ctx.fillStyle = PALETTE.hud;
    ctx.fillText(hud, BED.pad, FIELD.height - 18);
  }

  function draw(garden, cursor) {
    resize();
    clear();
    drawBeds(garden, cursor);
    drawHud(garden);
  }

  return { draw };
}
