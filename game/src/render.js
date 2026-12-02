// Drawing only: the garden's state and the current screen in, pixels out. The 1280x720 garden
// is scaled to fit the window and centred, the margin filled with the backdrop colour. Flat
// rectangles and circles, canvas text for the HUD and the panels.
import {
  BED, BED_COLS, BED_ROWS, CROPS, FIELD, FONT, PALETTE, PLOT, SEASONS,
  SEASON_DAYS, STAGE_NAMES,
} from './config.js';
import {
  STAGE_FLOWER, STAGE_LEAF, STAGE_MATURE, STAGE_SEED, STAGE_SPROUT,
  stageOf,
} from './garden.js';

export function createRenderer(canvas, garden) {
  const ctx = canvas.getContext('2d');

  function draw() {
    ctx.fillStyle = PALETTE.sky;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    for (let row = 0; row < BED_ROWS; row++) {
      for (let col = 0; col < BED_COLS; col++) {
        const x = col * PLOT;
        const y = row * PLOT;
        const bed = garden.beds[row * BED_COLS + col];
        ctx.fillStyle = bed.moisture > 0.25 ? PALETTE.soilWet : PALETTE.soil;
        ctx.fillRect(x + 4, y + 4, BED, BED);
        ctx.strokeStyle = PALETTE.bed;
        ctx.strokeRect(x + 4, y + 4, BED, BED);
        if (bed.crop) drawCrop(bed, x + 4, y + 4);
      }
    }
    drawHud();
  }

  function drawCrop(bed, x, y) {
    const stage = stageOf(bed.growth);
    const color = CROPS[bed.crop].color;
    ctx.fillStyle = color;
    if (stage === STAGE_SEED) {
      ctx.beginPath();
      ctx.arc(x + BED / 2, y + BED * 0.7, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (stage === STAGE_SPROUT) {
      ctx.fillRect(x + BED / 2 - 2, y + BED * 0.5, 4, BED * 0.3);
    } else if (stage === STAGE_LEAF) {
      ctx.fillRect(x + BED / 2 - 2, y + BED * 0.35, 4, BED * 0.45);
      ctx.beginPath();
      ctx.arc(x + BED / 2, y + BED * 0.4, 12, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(x + BED / 2, y + BED * 0.45, stage === STAGE_FLOWER ? 14 : 20, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawHud() {
    ctx.fillStyle = PALETTE.text;
    ctx.font = FONT;
    const season = SEASONS[Math.floor(garden.day / SEASON_DAYS) % 4];
    ctx.fillText(
      'day ' + garden.day + '  ' + season + '  gold ' + garden.gold +
      '  seeds ' + garden.seeds + '  water ' + garden.water,
      16, FIELD.height - 16,
    );
  }

  return { draw };
}
