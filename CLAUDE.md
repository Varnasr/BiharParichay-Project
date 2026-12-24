# BiharParichay-Project

Shared engineering standard: @.claude/engineering-standards.md. It applies to all work in this repository. This file adds what is specific to the project, and wins where the two disagree.

Bihar Parichay, a static resource on Bihar's society, economy, geography and
culture, live at bihar-parichayproject.netlify.app. No build step. `netlify.toml`
publishes the repository root, and `.github/workflows/static.yml` also
publishes it to GitHub Pages. `README.md` describes the sections.

## Commands

```bash
python3 scripts/check.py      # run by CI
python3 -m http.server 8000
```

## One figure lives in up to eight places

Everything is in `index.html`, in English and Hindi, with no shared source. A
figure can appear in the English prose, the Hindi prose, a card, a chart's data
array, a chart caption, a tool's data, a WhatsApp fact card and the README. When
you change one, search for the old value in both languages (the
Hindi text uses Western digits too) and change them together.

The review of 24 December 2026 found what that does:

- **The Hindi was wrong by ten in several places.** English millions were
  carried over to करोड़ or लाख with the decimal point left where it was.
  1 million is 10 लाख and 10 million is 1 करोड़. Convert, then check it.
- **One headline figure had the wrong year.** The 51.9% poverty rate is NITI
  Aayog's figure for 2015-16. It was shown as 2019-21, which is 33.76%.
- **The Census literacy rate is 61.8%.** 63.8% was the provisional figure of
  April 2011. The final Primary Census Abstract gives 61.8% (71.2% of men,
  51.5% of women).

## Where the tool data comes from

- `DISTRICT_DATA`: all 38 districts. Population, area, density, literacy, sex
  ratio and urban share are from the Census 2011 Primary Census Abstract;
  `check.py` holds the populations to the state total of 104,099,452. The `nfhs`
  pairs are [NFHS-6, NFHS-5] from the NFHS-6 district fact sheets, as compiled in
  ImpactMojo's `data/nfhs/nfhs6-districts.json`.
- **NFHS-6 does not report everything NFHS-5 did.** Anaemia, infant mortality and
  sanitation are not among its indicators, so those figures stay NFHS-5 or come
  from the Sample Registration System, and say so.
- `CONSTITUENCY_DATA`: all 40 seats, Election Commission results of 2024 and
  2019. The earlier table of 15 had the wrong winner in six and a wrong margin in
  most. Caste profiles and issues exist for those 15 only and have no source.
- `STATE_COMPARE_DATA`: Census 2011, MoSPI National Accounts 2024-25 (GSDP per
  person, which is not income), SRS, NFHS-6, PLFS 2025 and NITI Aayog's MPI
  2019-21. `null` means the source gives no figure, and the table says "not
  given".

## Figures that still have no source

Nobody has found a source for these, and they were left as they stand. Do not
quote them elsewhere: `SCHEME_DATA` and `ISSUE_PRIORITIES`; land held by caste
group; the leakage shares in the budget flow; the caste and party shares in the
chord diagram; food prices; remittances of Rs 50,000 to 80,000 crore; people
drinking arsenic water; Patna's sewage; heat deaths; and every quotation in
`QUOTES`.

## Libraries are in `vendor/`

Chart.js 4.6.3, D3 7.9.2, d3-sankey 0.12.3 and Leaflet 1.9.4 are copied from npm
with their licences in `vendor/LICENSES.txt`. Until 24 December 2026 they came
from three CDNs and the service worker cached them with `cache.addAll`, which is
all or nothing: one slow host and there was no offline copy at all. To upgrade,
replace the file, drop its `sourceMappingURL` line and look at every chart.
Map tiles still come from OpenStreetMap.

**Bump `CACHE_NAME` in `sw.js` with any change to `index.html` or `vendor/`.**

## Watch out for

- **Text inside an inline handler goes through `jsArg()`.** Every share button on
  the quotes was dead because the quotation marks in the text ended the
  `onclick` attribute. Nothing on the page showed it.
- **Text colours are `--ink-*` and fills are not.** One red cannot be ink on a
  dark page and a fill under white text. The `--ink-*` tokens change with the
  theme; a coloured box carrying white text uses a fixed dark fill.
- **Two hosts publish this folder.** A path closed in `netlify.toml` must also be
  deleted in `static.yml`, because GitHub Pages reads no redirects.
- **The password screen protects nothing.** It runs in the browser, and all the
  content is in the page source. Whether to keep it is the owner's decision.
