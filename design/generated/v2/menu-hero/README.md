# The menu's hero «میز آبی»: art sources

Drawn with Codex CLI from the prompts in `design/generated/v2/prompt-menu-table*.txt`, with the
café's own menu drawings as style references (`refs/`), all seen from above.

- `cup-*.png`: the drink of each hour (exported by `../export_menu_table.py` to `apps/web/public/brand/table/`).
- `props/`: beans, sugar, cardamom, the dhow-stamp coaster (cut from `props.png`).
- `meals/`: breakfast, honey and jam, tea, dates, candle (cut from `meals-sheet-2.png` by their
  outlines; `meals-sheet.png` was a first try whose pieces were cut at the cell edges), and the café's
  dinner, which is café food, not rice and kebab: pasta, a ciabatta sandwich, a salad (cut from
  `dinner-sheet.png`, prompt `prompt-menu-table-4.txt`).

Exported to `apps/web/public/brand/table/<name>.webp`, at most 600px, WebP 86.
