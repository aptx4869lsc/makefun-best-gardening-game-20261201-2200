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

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
  }
  window.addEventListener('resize', resize);
  resize();

  function draw(garden, screen) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = PALETTE.sky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const ox = (canvas.width - FIELD.width * scale) / 2;
    const oy = (canvas.height - FIELD.height * scale) / 2;
    ctx.setTransform(scale, 0, 0, scale, ox, oy);

    ctx.fillStyle = PALETTE.grass;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);

    for (let row = 0; row < BED_ROWS; row += 1) {
      for (let col = 0; col < BED_COLS; col += 1) {
        const x = PLOT.x + col * BED;
        const y = PLOT.y + row * BED;
        ctx.fillStyle = PALETTE.bed;
        ctx.fillRect(x, y, BED - 6, BED - 6);
        ctx.fillStyle = PALETTE.bedEdge;
        ctx.fillRect(x, y, BED - 6, 4);
      }
    }

    for (let row = 0; row < BED_ROWS; row += 1) {
      for (let col = 0; col < BED_COLS; col += 1) {
        const bed = garden.beds[col + row * BED_COLS];
        const x = PLOT.x + col * BED + 6;
        const y = PLOT.y + row * BED + 6;
        const stage = stageOf(bed);
        if (bed.crop) {
          ctx.fillStyle = bed.moisture > 0.35 ? PALETTE.soilWet : PALETTE.soil;
          ctx.fillRect(x, y, BED - 18, BED - 18);
          const color = CROPS[bed.crop].color;
          if (stage === STAGE_SEED) {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x + 42, y + 42, 5, 0, Math.PI * 2);
            ctx.fill();
          } else if (stage === STAGE_SPROUT) {
            ctx.fillStyle = color;
            ctx.fillRect(x + 40, y + 30, 4, 24);
          } else if (stage === STAGE_LEAF) {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x + 42, y + 42, 14, 0, Math.PI * 2);
            ctx.fill();
          } else if (stage === STAGE_FLOWER) {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x + 42, y + 34, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = PALETTE.accent;
            ctx.beginPath();
            ctx.arc(x + 42, y + 34, 4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x + 42, y + 42, 20, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    const cursor = garden.cursor;
    const cc = cursor % BED_COLS;
    const cr = Math.floor(cursor / BED_COLS);
    ctx.strokeStyle = PALETTE.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(PLOT.x + cc * BED + 3, PLOT.y + cr * BED + 3, BED - 12, BED - 12);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = PALETTE.panel;
    ctx.fillRect(0, canvas.height - 44, canvas.width, 44);
    ctx.fillStyle = PALETTE.text;
    ctx.font = FONT;
    const season = SEASONS[garden.season];
    const line = `${season} ${garden.seasonDay + 1}/${SEASON_DAYS}  day ${garden.day + 1}  gold ${garden.gold}  seeds ${garden.seeds}  water ${garden.water}`;
    ctx.fillText(line, 16, canvas.height - 16);
    if (screen === 'title') {
      ctx.fillStyle = PALETTE.panel;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = PALETTE.text;
      ctx.font = '48px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Hearthfield', canvas.width / 2, canvas.height / 2 - 20);
      ctx.font = FONT;
      ctx.fillText('arrows move  Q tool  E end day  Enter act', canvas.width / 2, canvas.height / 2 + 30);
      ctx.textAlign = 'left';
    }
  }

  return { draw };
}
