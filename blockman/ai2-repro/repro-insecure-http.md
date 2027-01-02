# Repro: Insecure HTTP URLs in mapRes.json

## Title
Insecure `http://` URLs in `modelRes.json` causing mixed content warnings / failures.

## Severity
P1

## Owner
AI-5 (Assets/Perf)

## Where
`blockman/blockman-go-map-template/modelRes.json`

## Repro Steps
1. Scan `blockman/blockman-go-map-template/modelRes.json` for `http://`.
2. Load game templates over HTTPS and observe mixed content blocking or failed texture/model fetches.

## Expected vs Actual
- **Expected:** All asset URLs use relative paths or HTTPS.
- **Actual:** Hardcoded `http://` endpoints present.

## Confidence
High
