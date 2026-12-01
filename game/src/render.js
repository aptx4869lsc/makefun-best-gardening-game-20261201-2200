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

  function drawSoil() {
    ctx.fillStyle = PALETTE.soil;
    ctx.fillRect(0, 560, FIELD.width, FIELD.height - 560);
    ctx.fillStyle = PALETTE.leafDark;
    for (let x = 0; x < FIELD.width; x += 40) {
      ctx.fillRect(x, 560, 20, 6);
    }
  }

  function drawBeds(garden) {
    for (let i = 0; i < BEDS.length; i++) {
      const bed = BEDS[i];
      const selected = i === garden.selectedBed;
      ctx.fillStyle = selected ? PALETTE.gold : PALETTE.bed;
      ctx.fillRect(bed.x - 4, bed.y - 4, bed.w + 8, bed.h + 8);
      ctx.fillStyle = bed.moisture > 0.35 ? PALETTE.soilWet : PALETTE.soil;
      ctx.fillRect(bed.x, bed.y, bed.w, bed.h);
      if (selected) {
        ctx.strokeStyle = PALETTE.text;
        ctx.lineWidth = 3;
        ctx.strokeRect(bed.x, bed.y, bed.w, bed.h);
      }
      if (garden.beds[i].crop) drawCrop(garden.beds[i]);
    }
  }

  function drawCrop(bed) {
    const crop = CROPS[bed.crop];
    const cx = bed.x + bed.w / 2;
    const cy = bed.y + bed.h / 2;
    if (bed.stage === STAGE_SPROUT) {
      ctx.fillStyle = PALETTE.leaf;
      ctx.fillRect(cx - 3, cy + 8, 6, 14);
      return;
    }
    if (bed.stage === STAGE_LEAF) {
      ctx.fillStyle = PALETTE.leaf;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 18, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    if (bed.stage === STAGE_VEGETATE) {
      ctx.fillStyle = PALETTE.leafDark;
      ctx.fillRect(cx - 4, cy - 18, 8, 40);
      ctx.fillStyle = PALETTE.leaf;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 10, 26, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    if (bed.stage === STAGE_MATURE) {
      ctx.fillStyle = crop.colour;
      ctx.beginPath();
      ctx.arc(cx, cy - 6, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.leaf;
      ctx.fillRect(cx - 3, cy + 8, 6, 16);
      return;
    }
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(cx, cy - 6, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawHud(garden) {
    ctx.fillStyle = PALETTE.panel;
    ctx.fillRect(0, 0, FIELD.width, 96);
    ctx.strokeStyle = PALETTE.panelLine;
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, FIELD.width - 2, 94);

    ctx.fillStyle = PALETTE.text;
    ctx.font = FONT;
    ctx.textBaseline = 'middle';
    ctx.fillText('Hearthfield', 24, 28);
    ctx.fillText(SEASONS[garden.seasonIndex] + '  day ' + garden.day + '/' + SEASON_DAYS, 24, 62);

    ctx.fillText('Gold ' + garden.gold, 240, 28);
    ctx.fillText('Water ' + garden.waterCans, 240, 62);

    let x = 400;
    for (const crop of Object.keys(CROPS)) {
      ctx.fillStyle = CROPS[crop].colour;
      ctx.fillRect(x, 18, 14, 14);
      ctx.fillStyle = PALETTE.text;
      ctx.fillText(CROPS[crop].name + ' seeds ' + garden.seeds[crop], x + 22, 28);
      ctx.fillText('harvest ' + garden.harvest[crop], x + 22, 62);
      x += 170;
    }

    ctx.fillStyle = PALETTE.water;
    ctx.fillRect(FIELD.width - 220, 18, 18, 18);
    ctx.fillStyle = PALETTE.text;
    ctx.fillText('Watering can in hand', FIELD.width - 192, 28);
    ctx.fillText('Q seed  W water  E harvest  X end day  S sell', FIELD.width - 220, 62);
  }

  function drawCalendar(garden) {
    const y = 624;
    ctx.fillStyle = PALETTE.panel;
    ctx.fillRect(24, y, FIELD.width - 48, 64);
    ctx.fillStyle = PALETTE.text;
    ctx.font = FONT;
    ctx.textBaseline = 'middle';
    ctx.fillText('Season calendar', 44, y + 20);
    const names = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    for (let i = 0; i < 7; i++) {
      const day = ((garden.day - 1 + i) % 7) + 1;
      const cx = 120 + i * 60;
      ctx.strokeStyle = day === garden.day ? PALETTE.gold : PALETTE.panelLine;
      ctx.strokeRect(cx, y + 12, 44, 40);
      ctx.fillStyle = day === garden.day ? PALETTE.gold : PALETTE.text;
      ctx.fillText(names[i] + ' ' + day, cx + 6, y + 32);
    }
  }

  function drawMessage(garden) {
    ctx.fillStyle = PALETTE.text;
    ctx.font = FONT;
    ctx.textBaseline = 'middle';
    ctx.fillText(garden.message, 24, 120);
  }

  function draw(garden) {
    clear();
    drawSoil();
    drawBeds(garden);
    drawCalendar(garden);
    drawHud(garden);
    drawMessage(garden);
    const status = garden.over ? 'Year complete' : 'Day ' + garden.day + ' ' + SEASONS[garden.seasonIndex];
    if (status !== lastStatus) {
      lastStatus = status;
      document.getElementById('status').textContent = status;
    }
  }

  return { draw };
}
