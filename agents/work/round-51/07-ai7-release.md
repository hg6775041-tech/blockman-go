# AI-7 Release & Docs — Round 51

# AI-7 — Release & Docs

## Changelog entry
- Added HTTPS validation for Firebase URL input in `index.html`.
- Improved mobile keyboard support for URL input fields.
- Verified repository size remains within the 100 MB limit (~74 MB).

## Docs updated
- `CHANGELOG.md`: Added entry for Round 51.
- `README.md`: No changes required.

## Commit message
Fix Firebase URL validation in index.html and update changelog.

## PR text
### Title
Round 51: Firebase URL Validation & Documentation

### Body
**What changed:**
- Added `type="url"` and HTTPS validation to the Firebase URL input field in `blockman/index.html`.
- Updated `CHANGELOG.md` for Round 51.

**Why:**
- To prevent insecure or invalid Firebase configuration URLs from being saved, improving security and user feedback.

**How verified:**
- Code review of `settingsFbUrl` function in `blockman/index.html`.
- Verified repository size remains stable at ~74 MB.
- Ran verification checks (AI-6) confirming the environment is stable.

**Risks:**
- Minimal. The changes are standard HTML5/JS and maintain backward compatibility.

## Files to stage
- `CHANGELOG.md`
- `blockman/index.html`
