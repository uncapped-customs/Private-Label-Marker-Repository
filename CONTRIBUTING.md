# Contributing

## The easy way: the forms

Go to **Issues**, then **New issue**, and pick a form. Fill in what you know, attach photos if you have them, and submit. A maintainer adds it to the data.

## Editing the data yourself

1. Open the file in `data/`, then click the pencil icon.
2. Make your change. Each entry is one line: copy an existing line and edit it, so the commas and brackets stay right. `note`, `sources`, `photos` and `rare` can be left out when empty.
3. Click **Commit changes**, then choose **Create a new branch and start a pull request**.
4. An automatic check runs. If it finds a problem, such as a typo in a source key or a missing photo file, it says what and where. Fix it in the same pull request.
5. A maintainer reviews and merges it, and the site updates within a minute or two.

### A pattern entry (`data/patterns/<marker>.json`)

```json
{
  "marker": "angel",
  "name": "Full Force Factory A4 Fly",
  "years": "~2004",
  "milled_by": "WDP for the Full Force team",
  "quantity": "13",
  "confidence": "claim",
  "rare": true,
  "note": "How to identify it, history, and a 'Pictured:' line describing the photos.",
  "sources": ["angels"],
  "photos": ["a4fly-fullforce-left"]
}
```

| Field | What to put |
|---|---|
| `marker` | Must match the file it's in. One of `timmy`, `angel`, `aka`, `shocker`, `ego`, `dm`, `icd`, `quest`, `alien`, `macdev` |
| `name` | On the AKA tab, start with `Viking:` or `Excalibur:` |
| `years` | `2002`, `2003–04` or `~2004` |
| `quantity` | A number, a range like `10–25`, `~200`, or `—` if unknown |
| `confidence` | `insider`, `consensus`, `claim` or `unknown` (see README) |
| `rare` | `true` puts it in "Ultra-low quantity & one-offs". Leave it out for production patterns. |
| `sources` | Keys from `data/sources.json`. To cite something new, add it there first: `"mykey": {"label": "Short title", "url": "https://…"}` |
| `photos` | File names in `img/`, without `.jpg` |
| `image_search` | Optional. Overrides the "image search" link's search words. |

## Photos

- Resize to 1600 px on the long side, save as JPG, and keep each file under 1.5 MB. Any photo editor works, or the free web tool squoosh.app.
- Name the file in lowercase with dashes, and end the name with the side shown: `dark-ir3-right.jpg` if the barrel points right, `-left` if it points left. The site uses that ending in the photo description. Names starting `catalog-` or `ad-` are labelled as catalog pages or ads, and names ending `-parts` as disassembled.
- Only upload photos you took, or that the owner has agreed to share.

## Rules of thumb

- A number needs a source, even if the source is "the owner, on MCB, 2019". If all we have is one person's word, rate it `claim`.
- Never delete a conflicting figure. Put both in the note, saying who said what, the way the Rollout Viking entry does.
- Keep notes factual and short. Long histories are welcome as a linked source.
