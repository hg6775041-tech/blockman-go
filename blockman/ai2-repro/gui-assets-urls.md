# Bug Report: Hardcoded TexturePacker URLs in GUI Assets

## Title
Hardcoded external URLs in GUI JSON assets

## Severity
P2

## Owner
AI-5

## Where
`blockman/gui/imageset/*.json` (multiple files)

## Repro
Run `grep -r "http" blockman/gui/imageset/` to see the list of files containing hardcoded URLs to `texturepacker.com`.

## Expected
Assets should be self-contained or use relative paths. External dependencies in production assets are a security and privacy risk.

## Actual
Many JSON files contain `app` fields pointing to `http://www.codeandweb.com/texturepacker` or `https://www.codeandweb.com/texturepacker`.

## Confidence
High
