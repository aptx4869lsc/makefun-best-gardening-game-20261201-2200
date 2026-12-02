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

function bedRect(col, row) {
  const x = PLOT.margin + col * (BED.w + PLOT.gap);
  const y = PLOT.margin + row * (BED.h + PLOT.gap);
  return { x, y, w: BED.w, h: BED.h };
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  let last = {};

  function text(value, key) {
    if (last[key] === value) return;
    last[key] = value;
  }

  function draw(garden, cursor) {
    ctx.fillStyle = PALETTE.sky;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.fillStyle = PALETTE.grass;
    ctx.fillRect(0, FIELD.height - 40, FIELD.width, 40);

    for (let row = 0; row < BED_ROWS; row++) {
      for (let col = 0; col < BED_COLS; col++) {
        const rect = bedRect(col, row);
        const bed = garden.beds[col + row * BED_COLS];
        const wet = bed.moisture >= 0.35;
        ctx.fillStyle = wet ? PALETTE.soilWet : PALETTE.soil;
        ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
        ctx.strokeStyle = PALETTE.bedEdge;
        ctx.strokeRect(rect.x + 0.5, rect.y + 0.5, rect.w - 1, rect.h - 1);
        if (bed.crop >= 0) {
          const stage = stageOf(bed.age);
          ctx.fillStyle = CROPS[bed.crop].colour;
          const cx = rect.x + rect.w / 2;
          const cy = rect.y + rect.h / 2;
          if (stage === STAGE_SEED) {
            ctx.beginPath();
            ctx.arc(cx, cy, 5, 0, Math.PI * 2);
            ctx.fill();
          } else if (stage === STAGE_SPROUT) {
            ctx.fillRect(cx - 2, cy - 10, 4, 20);
          } else if (stage === STAGE_LEAF) {
            ctx.beginPath();
            ctx.arc(cx, cy, 12, 0, Math.PI * 2);
            ctx.fill();
          } else if (stage === STAGE_FLOWER) {
            ctx.beginPath();
            ctx.arc(cx, cy - 6, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = PALETTE.accent;
            ctx.fillRect(cx - 2, cy, 4, 14);
          } else {
            ctx.beginPath();
            ctx.arc(cx, cy, 16, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        if (cursor.col === col && cursor.row === row) {
          ctx.strokeStyle = PALETTE.accent;
          ctx.lineWidth = 3;
          ctx.strokeRect(rect.x + 1.5, rect.y + 1.5, rect.w - 3, rect.h - 3);
          ctx.lineWidth = 1;
        }
      }
    }

    ctx.fillStyle = PALETTE.ink;
    ctx.font = FONT;
    ctx.textBaseline = 'top';
    const season = SEASONS[garden.season];
    const label = `${season} year ${garden.year} day ${garden.day + 1}  gold ${garden.gold}  seeds ${garden.seeds}  water ${garden.water}`;
    text(label, 'hud');
    ctx.fillText(label, 24, 24);
    const hint = 'arrows: move  enter: use tool  t: next tool  space: end day';
    text(hint, 'hint');
    ctx.fillStyle = PALETTE.dim;
    ctx.fillText(hint, 24, 48);
  }

  return { draw };
}
