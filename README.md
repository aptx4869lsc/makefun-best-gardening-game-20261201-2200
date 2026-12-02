# Make the best gardening game

Entry for the make.fun bounty [best-gardening-game-20261201-2200](https://make.fun/bounty/best-gardening-game-20261201-2200).

## Run

```
node --experimental-strip-types main.ts
```

Then open the game it serves, or run `node serve.ts` and visit `http://localhost:8080`.

## Play

Hearthfield is a small garden sim: plant seeds, water the beds, watch crops grow through
five stages, harvest at the right moment and sell before the year turns. The garden is a
fixed 1280x720 logical area scaled to the window, so the same seed always gives the same
garden.

- Move the cursor with the arrow keys or WASD.
- Pick a tool with 1 (seed), 2 (water) or 3 (harvest).
- Confirm with Enter or Space.
- End the day with E, sell the harvest with S.
- `?seed=N` fixes the garden; `?shot=start|play|end&seed=N` stages a screenshot scene.
