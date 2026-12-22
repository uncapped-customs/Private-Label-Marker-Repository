# Electro mill pattern archive, 1997–2006

A community reference for the milling patterns on late-1990s and early-2000s electronic paintball markers. It covers Bob Long Intimidators, WDP Angels, AKA Vikings and Excaliburs, Smart Parts Shockers, Planet Eclipse Egos (05/06), Dye DMs, ICD Bushmasters, BKOs, Freestyles and ProMasters, FEP Quests, Alien markers and MacDevs. For each pattern it records the years, who milled it, how many were made, how sure we are of that number, and photos. A second view covers DIY mods, aftermarket parts and full seal lists with metric alternates. A third view groups entries by team or private-label company (Dynasty, Shocktech, Warped Sportz and others) across every marker; a team gets its own section once it has three or more entries.

The forums where this was documented are closing down one by one. This archive keeps the information in one place that anyone can read, correct and add to.

**[Open the archive](https://uncapped-customs.github.io/Private-Label-Marker-Repository/)**

## How to contribute

You don't need to know any code to help.

- **Add a pattern or a count:** open an issue with the "Add a pattern or a count" form.
- **Fix something:** use the "Correct an entry" form.
- **Send a photo:** use the "Send a photo" form and drag your pictures in.

All three forms are under the **Issues** tab, then **New issue**. A maintainer checks each one before it goes on the site.

If you're comfortable editing files, you can change the data directly. See [CONTRIBUTING.md](CONTRIBUTING.md).

## How the numbers are rated

| Rating | Meaning |
|---|---|
| Insider | From the maker, machinist or team |
| Consensus | Repeated across several collector threads |
| Single claim | One post, listing or owner; not verified |
| Unknown | No credible figure found |

## What's in the repository

| Path | What it holds |
|---|---|
| `index.html`, `app.js` | The page itself. Leave these alone unless you're changing how the site looks. |
| `data/patterns/` | Every milling pattern, one file per marker (`timmy.json`, `angel.json` and so on) |
| `data/markers.json` | The marker tabs and their summaries |
| `data/mods.json` | DIY mods and how-tos |
| `data/parts.json` | The aftermarket parts catalog |
| `data/seals.json` | Seal lists |
| `data/sources.json` | Every source the entries cite, by short key |
| `img/` | Photos, as `.jpg` files no larger than 1600 px on the long side |
| `docs/` | Scanned manuals |
| `scripts/validate.mjs` | Checks the data for mistakes on every change |

## Viewing it on your own computer

Opening `index.html` by double-clicking won't load the data, because browsers block that. In this folder, run `python3 -m http.server`, then open http://localhost:8000.

## Credits and licence

Photos belong to the people who took them. If one is yours and you'd like a credit added or the photo removed, open a "Correct an entry" issue. The written entries and data are shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): you can reuse them with credit, as long as you share alike. The manuals in `docs/` remain the property of their makers and are kept here for reference.
