# Bug: Hardcoded External URLs in JSON Assets
## Severity: P1
## Owner: AI-5
## Where: blockman/gui/imageset/*.json
## Repro:
grep -r "http" blockman/gui/imageset/
## Expected:
Assets should not contain hardcoded external URLs to third-party tools.
## Actual:
Many JSON files in `blockman/gui/imageset/` contain `app` fields pointing to `http://www.codeandweb.com/texturepacker`.
## Confidence: High
