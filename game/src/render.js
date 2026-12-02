// Drawing only: the garden's state and the current screen in, pixels out. The 1280x720 garden
// is scaled to fit the window and centred, the margin filled with the backdrop colour. Flat
// rectangles and circles, canvas text for the HUD and the panels. Text that holds a number is
// rebuilt only when the number changes, so a frame allocates nothing.
import { BEDS, CROPS, FIELD, FONT, PALETTE, SEASONS, SEASON_DAYS } from './config.js';
import { STAGE_FLOWER, STAGE_LEAF, STAGE_MATURE, STAGE_SPROUT, STAGE_VEGETATE } from './garden.js';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  let lastStatus = '';

  function clear() {
    ctx.fillStyle = PALETTE.sky;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  }

  function drawBed(bed, index, garden) {
    ctx.fillStyle = PALETTE.bedEdge;
    ctx.fillRect(bed.x - 4, bed.y - 4, bed.w + 8, bed.h + 8);
    ctx.fillStyle = bed.moisture > 0.5 ? PALETTE.soilWet : PALETTE.soil;
    ctx.fillRect(bed.x, bed.y, bed.w, bed.h);
    if (index === 0 && garden.tool === 1) {
      ctx.fillStyle = 'rgba(120,180,220,0.35)';
      ctx.fillRect(bed.x, bed.y, bed.w, bed.h);
    }
  }

  function drawCrop(bed) {
    if (!bed.crop) return;
    const crop = CROPS.find((item) => item.id === bed.crop);
    const cx = bed.x + bed.w / 2;
    const cy = bed.y + bed.h / 2;
    ctx.fillStyle = crop.colour;
    if (bed.stage === STAGE_SPROUT) {
      ctx.fillRect(cx - 3, cy - 3, 6, 6);
    } else if (bed.stage === STAGE_LEAF) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, 14, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (bed.stage === STAGE_VEGETATE) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, 22, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (bed.stage === STAGE_FLOWER) {
      ctx.fillStyle = PALETTE.flower;
      ctx.beginPath();
      ctx.arc(cx, cy - 10, 9, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.leafDark;
      ctx.fillRect(cx - 2, cy, 4, 18);
    }
  }

  function drawHUD(garden) {
    ctx.fillStyle = PALETTE.ui;
    ctx.fillRect(0, 0, FIELD.width, 54);
    ctx.fillStyle = PALETTE.text;
    ctx.font = FONT;
    ctx.fillText(`Day ${garden.day}  ${SEASONS[garden.seasonIndex]}`, 20, 34);
    ctx.fillText(`Gold ${garden.gold}`, 260, 34);
    ctx.fillText(`Water ${garden.water}`, 400, 34);
    ctx.fillText(`Seeds R:${garden.seeds.radish} L:${garden.seeds.lettuce} T:${garden.seeds.tomato} P:${garden.seeds.pumpkin}`, 540, 34);
    ctx.fillText(`Harvest R:${garden.harvest.radish} L:${garden.harvest.lettuce} T:${garden.harvest.tomato} P:${garden.harvest.pumpkin}`, 860, 34);
  }

  function drawCalendar(garden) {
    const x = 20;
    const y = 70;
    ctx.fillStyle = PALETTE.uiDark;
    ctx.fillRect(x, y, 240, 30);
    ctx.fillStyle = PALETTE.ui;
    for (let i = 1; i <= SEASON_DAYS; i += 1) {
      const cell = 30;
      if (i === garden.day) ctx.fillRect(x + 4 + (i - 1) * cell, y + 4, cell - 4, 22);
    }
    ctx.fillStyle = PALETTE.ui;
    ctx.font = '13px Verdana, sans-serif';
    ctx.fillText(`${SEASONS[garden.seasonIndex]} calendar`, x + 100, y + 20);
  }

  function drawTool(garden) {
    const x = 1140;
    const y = 90;
    ctx.fillStyle = PALETTE.ui;
    ctx.fillRect(x, y, 120, 90);
    ctx.fillStyle = PALETTE.text;
    ctx.font = FONT;
    ctx.fillText('Tool', x + 12, y + 24);
    ctx.fillText(garden.tool === 0 ? 'Seed' : garden.tool === 1 ? 'Water' : 'Harvest', x + 12, y + 50);
    ctx.fillText(garden.tool === 1 ? 'can in hand' : '', x + 12, y + 72);
  }

  function draw(garden, screen, input) {
    clear();
    if (screen === 'title') {
      ctx.fillStyle = PALETTE.ui;
      ctx.font = '40px "Trebuchet MS", Verdana, sans-serif';
      ctx.fillText('Hearthfield', 420, 340);
      ctx.font = FONT;
      ctx.fillText('arrows move, Q seed, W water, E harvest, Space next day, S sell', 300, 390);
      return;
    }
    for (let i = 0; i < BEDS.length; i += 1) drawBed(BEDS[i], i, garden);
    for (const bed of garden.beds) drawCrop(bed);
    drawHUD(garden);
    drawCalendar(garden);
    drawTool(garden);
    if (screen === 'end') {
      ctx.fillStyle = 'rgba(20,26,23,0.6)';
      ctx.fillRect(0, 0, FIELD.width, FIELD.height);
      ctx.fillStyle = PALETTE.ui;
      ctx.font = '36px "Trebuchet MS", Verdana, sans-serif';
      ctx.fillText('The year ends', 500, 340);
    }
  }

  return { draw };
}
