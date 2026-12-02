# Make the best gardening game

Entry for the make.fun bounty [best-gardening-game-20261201-2200](https://make.fun/bounty/best-gardening-game-20261201-2200).

## Run

```
node --experimental-strip-types main.ts
```

Then open the game it serves, or run `node serve.ts` and visit `http://localhost:8080`.

## Play

Arrows move the bed cursor, Enter uses the current tool, T cycles seed / water / harvest,
Space ends the day. Crops grow one stage a day while their bed is moist enough; a mature
crop sells for its price when harvested. The same seed replays the same garden.
