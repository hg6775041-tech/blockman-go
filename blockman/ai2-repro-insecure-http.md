# Bug Report: Insecure HTTP URLs in Map Template

## Title
Insecure `http://` URLs in `modelRes.json`

## Severity
P1

## Owner
AI-5

## Where
`blockman/blockman-go-map-template/modelRes.json:1`

## Repro
1. Open `blockman/blockman-go-map-template/modelRes.json`.
2. Observe the `cover_url`, `file_url`, and `game_show_pic_url` fields.
3. They all use `http://static.sandboxol.com/...`.

## Expected
URLs should use `https://` to ensure secure asset loading.

## Actual
URLs use `http://`.

## Confidence
High
