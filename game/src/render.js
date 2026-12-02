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

  function bedRect(col, row) {
    return {
      x: PLOT.x + col * (BED + 18),
      y: PLOT.y + row * (BED + 18),
      w: BED,
      h: BED,
    };
  }

  function drawBed(rect, bed, selected) {
    ctx.fillStyle = PALETTE.bed;
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
    ctx.fillStyle = PALETTE.soil;
    ctx.fillRect(rect.x + 8, rect.y + 8, rect.w - 16, rect.h - 16);
    if (selected) {
      ctx.strokeStyle = PALETTE.accent;
      ctx.lineWidth = 4;
      ctx.strokeRect(rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4);
    }
  }

  function drawCrop(rect, bed) {
    if (!bed.crop) return;
    const stage = stageOf(null, bed);
    const crop = CROPS[bed.crop];
    const cx = rect.x + rect.w / 2;
    const cy = rect.y + rect.h / 2;
    if (stage === STAGE_SEED) {
      ctx.fillStyle = PALETTE.soilDark;
      ctx.beginPath();
      ctx.arc(cx, cy + 10, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (stage === STAGE_SPROUT) {
      ctx.strokeStyle = crop.leaf;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy + 20);
      ctx.lineTo(cx, cy);
      ctx.stroke();
    } else if (stage === STAGE_LEAF) {
      ctx.fillStyle = crop.leaf;
      ctx.beginPath();
      ctx.ellipse(cx - 10, cy, 14, 8, -0.4, 0, Math.PI * 2);
      ctx.ellipse(cx + 10, cy, 14, 8, 0.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (stage === STAGE_FLOWER) {
      ctx.fillStyle = crop.color;
      for (let i = 0; i < 5; i += 1) {
        const a = (i / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * 12, cy + Math.sin(a) * 12, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = crop.color;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = crop.leaf;
      ctx.fillRect(cx - 3, cy - 30, 6, 18);
    }
  }

  function panel(x, y, w, h) {
    ctx.fillStyle = PALETTE.panel;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = PALETTE.panelDark;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  }

  function text(value, x, y, color) {
    if (last !== value) {
      last = value;
    }
    ctx.fillStyle = color || PALETTE.text;
    ctx.font = FONT;
    ctx.textBaseline = 'middle';
    ctx.fillText(value, x, y);
  }

  function drawHud(garden) {
    panel(24, 24, 380, 96);
    text(`Day ${garden.day} of ${SEASON_DAYS}`, 44, 48);
    text(`${SEASONS[garden.seasonIndex]}`, 44, 76);
    text(`Gold ${garden.gold}   Seeds ${garden.seeds}   Water ${garden.water}   Harvest ${garden.harvest}`, 44, 104);
    panel(880, 24, 376, 96);
    text('Q seed   W water   E harvest', 900, 48);
    text('Arrows move   Enter act', 900, 76);
    text('Space end day   S sell', 900, 104);
  }

  function drawCalendar(garden) {
    panel(24, 600, 1232, 96);
    const cell = 288;
    for (let i = 0; i < SEASONS.length; i += 1) {
      const x = 40 + i * (cell + 8);
      ctx.fillStyle = i === garden.seasonIndex ? PALETTE.accent : PALETTE.panelDark;
      ctx.fillRect(x, 616, cell, 64);
      text(`${SEASONS[i]}`, x + 16, 648, i === garden.seasonIndex ? '#fff' : PALETTE.text);
    }
  }

  function draw(garden, cursor) {
    clear();
    for (let row = 0; row < BED_ROWS; row += 1) {
      for (let col = 0; col < BED_COLS; col += 1) {
        const rect = bedRect(col, row);
        drawBed(rect, garden.beds[row * BED_COLS + col], col === cursor.col && row === cursor.row);
        drawCrop(rect, garden.beds[row * BED_COLS + col]);
      }
    }
    drawHud(garden);
    drawCalendar(garden);
  }

  return { draw };
}
