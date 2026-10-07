# The menu's hero «رومیزی آبی»: art sources

Drawn with Codex CLI from the prompts in `design/generated/v2/prompt-menu-table*.txt`, with the
café's own menu drawings as style references (`refs/`), all seen from above.

- `cup-*.png`: the drink of each hour (exported by `../export_menu_table.py` to `apps/web/public/brand/table/`).
- `props/`: beans, sugar, cardamom, the dhow-stamp coaster (cut from `props.png`).
- `meals/`: breakfast, honey and jam, tea, dates, candle (cut from `meals-sheet-2.png` by their
  outlines; `meals-sheet.png` was a first try whose pieces were cut at the cell edges), and the café's
  dinner, which is café food, not rice and kebab: pasta, a ciabatta sandwich, a salad (cut from
  `dinner-sheet.png`, prompt `prompt-menu-table-4.txt`).

Exported to `apps/web/public/brand/table/<name>.webp`, at most 600px, WebP 86.

- `cloth-gingham.png`: the café's gingham tablecloth with its lace edge (prompt `../prompt-menu-cloth.txt`,
  from `design/references/15.jpg`). Cut, at 0.6 of its size, into two WebP of the same width: the 1098px
  stretch whose two ends match (the 92px checks and the 122px scallops both repeat there, seam feathered),
  split at row 780 into `cloth-gingham-2.webp` (the 176 rows above it, which also tile upwards) and
  `cloth-lace-2.webp` (the lace strip below it). The hero sets them at the real cloth's scale beside the
  plates (`--k` in `menuHero.module.css`). A changed cloth gets a new number.
- `cloth-table-sheet.png` (prompt `../prompt-menu-cloth-table.txt`): the things on the cloth, drawn whole at
  one scale (a 26 cm plate is 474 px): the breakfast and pasta plates, the napkin with fork and knife, a
  saucer of dates, the pothos glass and the bamboo napkin box. Cut by their outlines into `cloth-table/`
  and exported to `apps/web/public/brand/table/` (`plate-breakfast`, `plate-pasta`, `napkin-cutlery`,
  `dates-saucer`, `pothos`, `napkin-box`).
