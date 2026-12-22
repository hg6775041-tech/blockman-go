# Blockman GO map template pack (`g20151633.zip`)

Source: https://www.mediafire.com/file/2uo2k513wg1i079/g20151633.zip/file

## What this pack is

This is **NOT an engine**. It is a Blockman GO **map / world-template data pack**
that only runs inside the official Blockman GO client app. There is no engine
source code, no native library (`.so`/`.dll`/`.exe`), and no standalone
runtime in it.

Contents:

- `map/map000`, `map/map-1593519096` — Minecraft **Anvil region files**
  (`.mca`, `r.x.z.mca`) + `setting.json` / `originSetting.json` / `metadata`.
  These are Minecraft-format world regions.
- `resource/`, `gui/`, `resource/imageset/` — Blockman GO UI definitions
  (JSON) and image-set atlases.
- `plugin/myplugin/` — Blockman GO plugin scripts (lua + json): blocks, items,
  buffs, missiles, regions, stages, etc.
- `lua/client/ui/init.lua` — client-side UI glue.
- `lang/` — translations.
- `id_mappings.json`, `files.json`, `setting.json`, `plugin_setting.json` —
  Blockman GO project metadata.

## Can we use "the whole engine" from it?

No. The engine is the Blockman GO client application itself, which is not
included here. This pack is data consumed by that client. You cannot run it
standalone, and you cannot drop it into our HTML/JS voxel game (`blockman/`)
or into an Android APK as an engine.

## What IS reusable

- The `.mca` region files are standard Minecraft Anvil format. They can be
  parsed with an Anvil reader (e.g. a JS/Python `anvil` parser) to import
  the terrain/blocks into our own world format — useful if we want to ship a
  pre-built world instead of procedural generation.
- The JSON block/item definitions and image-set atlases can inform our
  block/item catalogue and UI layout, but they are Blockman GO-specific
  schemas and need conversion.
- The lua plugin logic is Blockman GO-specific and not portable.

## Recommendation

Keep this pack as reference data only. Do not attempt to "use the engine"
from it. If we want a Minecraft-format world in our game, write/import an
Anvil parser for the `.mca` files rather than trying to run this pack.