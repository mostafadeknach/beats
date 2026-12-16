# Beat previews for mostafadeknach.com

This is the beat preview player on the Beats page of https://mostafadeknach.com.
Preview only: no prices, no cart, no downloads. Each beat has Request, Share and Record yourself.

## Add a beat (no coding)
1. Upload the tagged preview MP3 into the `audio` folder (Add file > Upload files).
2. Upload the square cover (JPG, about 1000 x 1000) into the `covers` folder.
3. Open `beats.csv`, press the pencil, and add ONE new line right under the first line (newest beats go on top):

```
TITLE,BPM,Scale/Maqam,Root,Microtonal,Time signature,Groove,Mood,Lead,Region,Genre,cover.jpg,preview.mp3
```

Example:
```
MERCHANT,142,Hijaz,D,No,4/4,Trap,Dark/Mysterious,Buzuq/Strings,Levant,Oriental Trap,merchant.jpg,merchant.mp3
```

- Separate columns with commas. Never put a comma inside a value.
- For several values in one column, use `/` (for example `Dark/Mysterious`).
- Microtonal is `Yes` or `No`.
- For Scale/Maqam you can type the maqam or the Western name (Hijaz or Phrygian Dominant); the player shows both.
- Use Latin letters only.
4. Press **Commit changes**. The site updates in about a minute.

## Remove a sold beat
Delete its line in `beats.csv` and commit. You can also delete its MP3 and cover.
