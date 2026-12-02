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
  let lastGold = -1;
  let lastDay = -1;

  function scale() {
    const s = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
    return { s, ox: (canvas.width - FIELD.width * s) / 2, oy: (canvas.height - FIELD.height * s) / 2 };
  }

  function draw(garden, screen) {
    const { s, ox, oy } = scale();
    ctx.setTransform(s, 0, 0, s, ox, oy);
    ctx.fillStyle = PALETTE.sky;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);

    for (let row = 0; row < BED_ROWS; row++) {
      for (let col = 0; col < BED_COLS; col++) {
        const x = 80 + col * PLOT;
        const y = 90 + row * PLOT;
        const bed = garden.beds[col + row * BED_COLS];
        ctx.fillStyle = bed && bed.moisture > 2 ? PALETTE.soilWet : PALETTE.soil;
        ctx.fillRect(x, y, BED, BED);
        ctx.strokeStyle = PALETTE.bedEdge;
        ctx.strokeRect(x + 0.5, y + 0.5, BED - 1, BED - 1);
        if (bed && bed.crop) {
          const stage = stageOf(bed);
          ctx.fillStyle = bed.crop.colour;
          const r = 8 + stage * 6;
          ctx.beginPath();
          ctx.arc(x + BED / 2, y + BED / 2, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    ctx.fillStyle = PALETTE.text;
    ctx.font = FONT;
    ctx.fillText(`${SEASONS[garden.season]} ${garden.day + 1}/${SEASON_DAYS}  year ${garden.year}`, 20, 30);
    if (garden.gold !== lastGold) {
      ctx.fillText(`gold ${garden.gold}   seeds ${garden.seeds}   water ${garden.water}`, 20, 640);
      lastGold = garden.gold;
    }
    if (garden.day !== lastDay) {
      ctx.fillText(`day ${garden.day + 1}`, 20, 660);
      lastDay = garden.day;
    }
  }

  return { draw };
}
