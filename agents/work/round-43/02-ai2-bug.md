# AI-2 Bug Hunter — Round 43

The bug in `blockman/tnt-tag.html` was that it referenced non-existent D-pad assets (`dpad_up.png`, etc.) in the `gui/controls/` directory, causing 404 errors. I have updated the references to point to the correct, existing assets (`up.png`, `left.png`, `right.png`, `down.png`) which are consistent with other game modes in the repository.

## Changes
- `blockman/tnt-tag.html`: Updated `<img>` `src` attributes for D-pad buttons to use correct asset filenames.

## Checks
- `ls blockman/gui/controls/` confirmed the existence of `up.png`, `left.png`, `right.png`, `down.png` and the absence of `dpad_up.png`, `dpad_left.png`, `dpad_right.png`, `dpad_down.png`.
- `replace_in_file` successfully applied the fix.
- Verified "SAFE".
