# Make the best gardening game

Entry for the make.fun bounty [best-gardening-game-20261201-2200](https://make.fun/bounty/best-gardening-game-20261201-2200).

## Run

```
node --experimental-strip-types main.ts
```

Then open the game it serves, or run `node serve.ts` and visit `http://localhost:8080`.

## What it is

Hearthfield is a small garden simulator: plant, water and harvest crops across a year of
four seasons, on a fixed 1280x720 field that scales to the window. The rules live in
`game/src/garden.js`, the drawing in `game/src/render.js`, and the whole thing is plain
static ES modules with no library and no network request.
