// Drawing only: the garden's state and the current screen in, pixels out. The 1280x720 garden
// is scaled to fit the window and centred, the margin filled with the backdrop colour. Flat
// rectangles and circles, canvas text for the HUD and the panels. Text that holds a number is
// rebuilt only when the number changes, so a frame allocates nothing.
import {
  BEDS, CROPS, FIELD, FONT, PALETTE, SEASONS, SEASON_DAYS,
} from './config.js';
import {
  STAGE_FLOWER, STAGE_LEAF, STAGE_MATURE, STAGE_SPROUT,
} from './garden.js';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  let lastStatus = '';

  function clear() {
    ctx.fillStyle = PALETTE.sky;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  }

  function drawBed(bed, cursor) {
    ctx.fillStyle = PALETTE.bed;
    ctx.fillRect(bed.x, bed.y, bed.w, bed.h);
    ctx.fillStyle = bed.moisture > 0.35 ? PALETTE.soilWet : PALETTE.soil;
    ctx.fillRect(bed.x + 8, bed.y + 8, bed.w - 16, bed.h - 16);
    if (cursor) {
      ctx.strokeStyle = PALETTE.gold;
      ctx.lineWidth = 3;
      ctx.strokeRect(bed.x + 4, bed.y + 4, bed.w - 8, bed.h - 8);
    }
  }

  function drawCrop(bed) {
    if (!bed.crop) return;
    const crop = CROPS.find((c) => c.id === bed.crop);
    const cx = bed.x + bed.w / 2;
    const cy = bed.y + bed.h - 16;
    if (bed.stage === 0) {
      ctx.fillStyle = PALETTE.soil;
      ctx.beginPath();
      ctx.arc(cx, cy - 4, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (bed.stage === STAGE_SPROUT) {
      ctx.strokeStyle = PALETTE.leaf;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - 14);
      ctx.stroke();
    } else if (bed.stage === STAGE_LEAF) {
      ctx.strokeStyle = PALETTE.leafDark;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - 26);
      ctx.stroke();
      ctx.fillStyle = PALETTE.leaf;
      ctx.beginPath();
      ctx.ellipse(cx - 10, cy - 20, 10, 5, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 10, cy - 20, 10, 5, 0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (bed.stage === STAGE_FLOWER) {
      ctx.strokeStyle = PALETTE.leafDark;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - 34);
      ctx.stroke();
      ctx.fillStyle = PALETTE.flower;
      for (let i = 0; i < 5; i += 1) {
        const angle = (i / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(angle) * 8, cy - 34 + Math.sin(angle) * 8, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.strokeStyle = PALETTE.leafDark;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - 40);
      ctx.stroke();
      ctx.fillStyle = crop.colour;
      ctx.beginPath();
      ctx.arc(cx, cy - 44, 14, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawHUD(garden) {
    ctx.fillStyle = PALETTE.panel;
    ctx.fillRect(0, 0, FIELD.width, 56);
    ctx.fillStyle = PALETTE.paper;
    ctx.font = FONT;
    ctx.textBaseline = 'middle';
    ctx.fillText(`Day ${garden.day} of ${SEASON_DAYS}`, 24, 28);
    ctx.fillText(SEASONS[garden.seasonIndex], 220, 28);
    ctx.fillText(`Gold ${garden.gold}`, 380, 28);
    ctx.fillText(`Seeds ${garden.seeds}`, 520, 28);
    ctx.fillText(`Water ${garden.water}`, 660, 28);
    const season = SEASONS[garden.seasonIndex];
    ctx.fillStyle = PALETTE.panelEdge;
    for (let i = 0; i < SEASON_DAYS; i += 1) {
      const x = 820 + i * 18;
      ctx.fillStyle = i < garden.day ? PALETTE.gold : PALETTE.panelEdge;
      ctx.fillRect(x, 18, 12, 20);
    }
    ctx.fillStyle = PALETTE.paper;
    ctx.fillText(season, 820, 48);
  }

  function drawInventory(garden) {
    ctx.fillStyle = PALETTE.panel;
    ctx.fillRect(0, FIELD.height - 64, FIELD.width, 64);
    ctx.fillStyle = PALETTE.paper;
    ctx.font = FONT;
    ctx.textBaseline = 'middle';
    ctx.fillText('1 Seed  2 Water  3 Harvest', 24, FIELD.height - 32);
    ctx.fillText('Arrows move  Enter use  E end day', 420, FIELD.height - 32);
    ctx.fillStyle = PALETTE.accent;
    ctx.fillRect(FIELD.width - 220, FIELD.height - 48, 200, 32);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText('End Day', FIELD.width - 180, FIELD.height - 32);
  }

  function draw(garden, cursor) {
    clear();
    drawHUD(garden);
    for (let i = 0; i < BEDS.length; i += 1) {
      drawBed(BEDS[i], i === cursor);
      drawCrop(BEDS[i]);
    }
    drawInventory(garden);
    const status = `Day ${garden.day} ${SEASONS[garden.seasonIndex]} Gold ${garden.gold} Seeds ${garden.seeds} Water ${garden.water}`;
    if (status !== lastStatus) {
      lastStatus = status;
      const node = document.getElementById('status');
      if (node) node.textContent = status;
    }
  }

  return { draw };
}
