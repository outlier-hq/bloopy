---
"@bloopy/ui": minor
---

Add `FileUpload`, `ColorPicker`, `ColorSwatch`, and `Poll`.

- `FileUpload` is a real file input opened by a big button, with drag and drop on a desktop as an extra. It checks the type, the size, and the count, says why a file was not added through the field, and lists the files with thumbnails, a progress bar that your app drives, and remove buttons.
- `ColorPicker` shows the palette colors as chunky round swatches that follow the theme, with optional hue, saturation, and lightness sliders and a hex field. Its value is a hex code. `ColorSwatch` shows a picked color.
- `Poll` lets people vote with one tap, then fills a bar for each option to its share with a spring, with the percentage, the count, and a check on their own vote. Screen readers hear the results once.
