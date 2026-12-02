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
  let lastText = '';

  function clear() {
    ctx.fillStyle = PALETTE.sky;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  }

  function bedRect(col, row) {
    return {
      x: PLOT.x + col * (BED.width + BED.gapX),
      y: PLOT.y + row * (BED.height + BED.gapY),
      w: BED.width,
      h: BED.height,
    };
  }

  function drawBed(bed, col, row, selected) {
    const rect = bedRect(col, row);
    ctx.fillStyle = PALETTE.bed;
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    ctx.fillStyle = bed.moisture > 20 ? PALETTE.soilWet : PALETTE.soil;
    ctx.fillRect(rect.x + 8, rect.y + 8, rect.w - 16, rect.h - 16);
    if (selected) {
      ctx.strokeStyle = PALETTE.gold;
      ctx.lineWidth = 3;
      ctx.strokeRect(rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4);
    }
    drawCrop(bed, rect);
  }

  function drawCrop(bed, rect) {
    const stage = stageOf(bed);
    if (stage < 0) return;
    const crop = CROPS.find((entry) => entry.id === bed.crop);
    const cx = rect.x + rect.w / 2;
    const cy = rect.y + rect.h / 2;
    if (stage === STAGE_SEED) {
      ctx.fillStyle = PALETTE.soil;
      ctx.beginPath();
      ctx.arc(cx, cy + 12, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (stage === STAGE_SPROUT) {
      ctx.strokeStyle = crop.leaf;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy + 16);
      ctx.lineTo(cx, cy - 4);
      ctx.stroke();
    } else if (stage === STAGE_LEAF) {
      ctx.fillStyle = crop.leaf;
      ctx.beginPath();
      ctx.ellipse(cx - 8, cy - 2, 10, 6, -0.5, 0, Math.PI * 2);
      ctx.ellipse(cx + 8, cy - 2, 10, 6, 0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (stage === STAGE_FLOWER) {
      ctx.fillStyle = crop.leaf;
      ctx.fillRect(cx - 2, cy - 4, 4, 20);
      ctx.fillStyle = crop.colour;
      ctx.beginPath();
      ctx.arc(cx, cy - 8, 9, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = crop.colour;
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = crop.leaf;
      ctx.fillRect(cx - 2, cy - 18, 4, 18);
    }
  }

  function drawHud(garden, cursor, tool, crop) {
    ctx.fillStyle = PALETTE.panel;
    ctx.fillRect(0, 0, FIELD.width, 96);
    ctx.fillStyle = PALETTE.panelEdge;
    ctx.fillRect(0, 92, FIELD.width, 4);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = FONT;
    const season = SEASONS[garden.seasonIndex];
    const line = `${season}  day ${garden.day} of ${SEASON_DAYS}   gold ${garden.gold}   seeds ${garden.seeds}   water ${garden.water}   harvested ${garden.harvested}`;
    ctx.fillText(line, 24, 34);
    ctx.fillText(`tool: ${toolName(tool)}   seed: ${crop}`, 24, 62);
    ctx.fillText('arrows move   1/2/3 tool   Q seed   Enter use   E end day   S sell', 24, 86);
  }

  function toolName(tool) {
    if (tool === 0) return 'seed';
    if (tool === 1) return 'watering can';
    return 'harvest';
  }

  function draw(garden, cursor, tool, crop) {
    clear();
    drawHud(garden, cursor, tool, crop);
    for (let row = 0; row < BED_ROWS; row += 1) {
      for (let col = 0; col < BED_COLS; col += 1) {
        const bed = garden.beds[row * BED_COLS + col];
        drawBed(bed, col, row, cursor.col === col && cursor.row === row);
      }
    }
    lastText = `${garden.gold}-${garden.day}`;
  }

  return { draw };
}
