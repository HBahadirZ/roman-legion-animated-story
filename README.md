# Life as a Roman Legionary

Episode 1 of the history channel Two Lenses, drawn and animated in code with [Remotion](https://www.remotion.dev). It follows a young recruit in the Roman legions to the year 9 AD.

```bash
npm install
npm run dev            # preview in Remotion Studio
npx remotion render    # render to out/
```

- `src/scenes/` – scenes, grouped into a few files
- `src/lib/` – shared drawing code
- `src/scriptData.ts`, `src/timing.json` – script and narration timing
- `public/vo/` – narration, one file per scene
- `scripts/` – timing and still-frame helpers
