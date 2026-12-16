# CI recovery — 2026-12-16

Run 49902341760, commit 39bd24b8161259e01ffe432f3e1ea5ac18939495: validation passed (739 entities, 180 works, 210 sources, 130 bindings); all 12 tests passed. Build check failed on 21 generated files.

Recovery: on a clean checkout of current main with Node 22, run `npm run build`, then `npm run check`. Review generated diff and commit generated outputs together. Do not weaken the check or change source evidence to satisfy generated output. Consumer runtime installation is separate.

Run: https://github.com/darknigthmare/Yautja_Base/actions/runs/49902341760
