---
"@bloopy/ui": patch
---

Make `FileUpload` fast for hundreds of files. Adding files no longer compares each new file with every other file, and the list makes one size formatter for each unit instead of one for each row on every render.
