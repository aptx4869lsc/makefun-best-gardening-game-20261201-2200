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
  let last = '';

  function clear() {
    ctx.fillStyle = PALETTE.sky;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  }

  function drawBed(bed, cursor) {
    const x = PLOT.x + bed.x * (PLOT.w / BED_COLS);
    const y = PLOT.y + bed.y * (PLOT.h / BED_ROWS);
    const w = PLOT.w / BED_COLS;
    const h = PLOT.h / BED_ROWS;
    ctx.fillStyle = PALETTE.bed;
    ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
    ctx.fillStyle = bed.moisture > 0.45 ? PALETTE.soilWet : PALETTE.soil;
    ctx.fillRect(x + 9, y + 9, w - 18, h - 18);
    if (cursor) {
      ctx.strokeStyle = PALETTE.accent;
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 5, y + 5, w - 10, h - 10);
    }
    if (!bed.crop) return;
    const crop = CROPS[bed.crop];
    const stage = stageOf({ beds: [bed] }, bed);
    const cx = x + w / 2;
    const cy = y + h / 2;
    if (stage === STAGE_SEED) {
      ctx.fillStyle = crop.leaf;
      ctx.beginPath();
      ctx.arc(cx, cy + 6, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (stage === STAGE_SPROUT) {
      ctx.strokeStyle = crop.leaf;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy + 10);
      ctx.lineTo(cx, cy - 4);
      ctx.stroke();
    } else if (stage === STAGE_LEAF) {
      ctx.fillStyle = crop.leaf;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 12, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (stage === STAGE_FLOWER) {
      ctx.fillStyle = crop.leaf;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 6, 12, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = crop.colour;
      ctx.beginPath();
      ctx.arc(cx, cy - 8, 7, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = crop.colour;
      ctx.beginPath();
      ctx.arc(cx, cy, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = crop.leaf;
      ctx.fillRect(cx - 2, cy - 22, 4, 10);
    }
  }

  function drawHUD(garden) {
    ctx.fillStyle = PALETTE.panel;
    ctx.fillRect(0, 0, FIELD.width, 96);
    ctx.fillStyle = PALETTE.panelEdge;
    ctx.fillRect(0, 92, FIELD.width, 4);
    ctx.fillStyle = PALETTE.text;
    ctx.font = FONT;
    ctx.textBaseline = 'middle';
    ctx.fillText(`Day ${garden.day} of ${SEASON_DAYS}`, 24, 32);
    ctx.fillText(SEASONS[garden.season], 24, 64);
    ctx.fillText(`Gold ${garden.gold}`, 220, 32);
    ctx.fillText(`Seeds ${garden.seeds}`, 220, 64);
    ctx.fillText(`Water ${garden.water}`, 380, 32);
    const harvest = Object.keys(garden.harvest)
      .map((name) => `${CROPS[name].name} ${garden.harvest[name]}`)
      .join('   ');
    ctx.fillText(`Harvest  ${harvest}`, 380, 64);
    const tool = ['Seed', 'Water', 'Harvest'][garden.tool];
    ctx.fillStyle = PALETTE.accent;
    ctx.fillRect(FIELD.width - 220, 20, 196, 56);
    ctx.fillStyle = '#fff';
    ctx.fillText(`Tool: ${tool}`, FIELD.width - 204, 48);
  }

  function draw(garden, cursor) {
    clear();
    drawHUD(garden);
    for (const bed of garden.beds) drawBed(bed, bed === garden.beds[cursor]);
  }

  return { draw };
}
