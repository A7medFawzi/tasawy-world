# Design board tools (backup)

Python scripts used to generate and publish the design boards on the Claude Design canvases. Saved here so a new chat does not have to rebuild them. Reference only: not app code, not shipped.

## What is here
- `gen_*.py`: one generator per lesson or screen (e.g. `gen_l81.py` = lesson 8.1, `gen_l7*.py` = unit 7). `gen_lib.py`, `gen_common.py`, `gen_pm_lib.py` hold shared helpers; `dc_harness.py` wraps a board as a `.dc.html` file.
- `pub7.py`: publishes boards to the canvas (see the canvas notes in the master reference doc).
- `render_all.py`, `shot.py`, `sheet.py`: render boards to PNG and build contact sheets for checking.
- `*_blobs.json`, `blobmap.json`, `hug*.json`, `*_titles.json`: id and title maps the generators read.
- `cutout.py`, `resize_chars.py`: art preparation.

## Paths to fix before running
The scripts were written for the original sandbox layout and use absolute paths:
- `/home/claude/tasawy-assets/...` (characters, props, backgrounds). The same files are in the repo under `public/art/` (characters, props, backgrounds, avatars, brand).
- `/home/claude/canvas/project/` is the working copy of the canvas. Get it again from the live canvas with the artifact tools (list files, then read), never from memory.
- `blobmap.json` and `*_blobs.json` map uploaded asset ids to files. Re-uploading assets gives new ids: rebuild them rather than trusting old ids.
Change the paths (or symlink them) once, at the top of each script or in `gen_lib.py`.

## Rules
- Characters and backgrounds are the founder's art: never redraw or recolor.
- Check the canvas version (`get_artifact`) before publishing; replacing a board Ahmed edited erases his edits.
- No secrets live in these files. Keep it that way.
