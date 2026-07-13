# Contributing

Bug reports, focused fixes, and documentation improvements are welcome. Open an issue before starting a large feature or API-surface expansion so the scope can be agreed on first.

## Development setup

1. Install Node.js 20 or newer for development and tests.
2. Run `npm ci`.
3. Run `npm test` and `npm run build`.
4. Run `npm pack --dry-run --json` and confirm that no tests or test helpers are included.

Use synthetic fixtures. Do not submit Image Relay API keys, customer assets, account-specific IDs, private URLs, or unredacted API responses.

## Pull requests

- Keep each pull request focused on one change.
- Add tests for behavior changes and API additions.
- Update the tool reference and registry-count test when adding or removing tools.
- Document any endpoint assumptions or live verification separately from unit tests.

By contributing, you agree that your contribution is licensed under the repository's MIT License.
