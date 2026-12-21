# Bruno acceptance

Plan digest `sha256:ed2568cad8be6c29cf2a52c1e67e19a690d4ca71fb1a8a70e8006013f8380101`. The collection runs with official Bruno CLI 4.3.0 in its safe sandbox.

Pass `--env-var "host=$BRUNO_TEST_HOST"` to target a different test service origin. Set `BRUNO_TEST_HOST` to that origin, for example `http://127.0.0.1:8080`. Evidence manages `environments/test.bru` and its business clocks.

## Local test credentials

Match each credential to its role reference and identity slot below. Append one `--env-var "<Bruno variable>=$LOCAL_TEST_CREDENTIAL"` per variable used by the flow. Use a separate local credential for the `foreign` slot.

| Bruno variable | Role reference | Identity slot |
| --- | --- | --- |
| `auth_foreign_73aa6426f4d8b7d6` | 156330a3-78e1-56eb-a7d0-f5a95e2247e2 | `foreign` |
| `auth_foreign_955e18d9cf1ab555` | afcb98fa-15d1-5ab4-9b33-78b41085755d | `foreign` |
| `auth_foreign_bb4401b9d5731fdb` | bcf7ec24-960e-5c7d-b93e-c00e2744e37b | `foreign` |
| `auth_foreign_bf5523b88b05d9d2` | 942e3e12-91ff-5c99-8a5d-9e7ca9e33d77 | `foreign` |
| `auth_foreign_ce4f4ae675317963` | 7e478f09-9208-5ddf-92c7-d48551a25827 | `foreign` |
| `auth_primary_73aa6426f4d8b7d6` | 156330a3-78e1-56eb-a7d0-f5a95e2247e2 | `primary` |
| `auth_primary_8dd9c062e25c9e39` | role.unauthorized | `primary` |
| `auth_primary_955e18d9cf1ab555` | afcb98fa-15d1-5ab4-9b33-78b41085755d | `primary` |
| `auth_primary_bb4401b9d5731fdb` | bcf7ec24-960e-5c7d-b93e-c00e2744e37b | `primary` |
| `auth_primary_bf5523b88b05d9d2` | 942e3e12-91ff-5c99-8a5d-9e7ca9e33d77 | `primary` |
| `auth_primary_ce4f4ae675317963` | 7e478f09-9208-5ddf-92c7-d48551a25827 | `primary` |

From the collection directory, run one flow with `bru run <tier>/<flow> --env test --sandbox safe --bail --env-var "host=$BRUNO_TEST_HOST"`. Each flow folder has the scenario name in its metadata.

Reset the test ledger and reload seeds before each independent flow, including derived flows and retries. When isolation is manual, run one folder at a time.

## Commands from the project root

Use tier commands when the test environment provides per-flow isolation.

- smoke (2 flows, 14 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 00-smoke -r --env test --bail)
  ```

- happy (4 flows, 82 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 10-happy-path -r --env test)
  ```

- ruleCounterexamples (0 flows, 0 mapped requests)
  No runnable flows.

- full (105 flows, 1004 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 00-smoke 10-happy-path 30-derived-neg -r --env test)
  ```

## Assertion coverage and failure lookup

`bruno-tool-binding.json` maps each flow and occurrence to its ordered requests, negative-case source, and obligation IDs. The full ID is the percent-encoded flow ID, a slash, the percent-encoded occurrence ID, a slash, and the obligation suffix. `requestCount` is the end of the occurrence’s request prefix. `unsupported` lists obligations requiring formal acceptance.

12 flows require the native runner.
- Use formal acceptance for idempotency, true concurrency, async polling, and full response-schema obligations. Prefixes stop after a failing request.
- Location and generated identity checks in Bruno cover conventional ASCII HTTP(S) hostnames and dotted-decimal IPv4. Full URL semantics, including IPv6, internationalized or escaped hostnames, and noncanonical address syntax, require formal acceptance.
- Request counts cover plan-mapped requests. The collection can also contain auxiliary summary checks.

For client verification, read interaction-acceptance.json and copy client-binding.example.json outside the managed directory into the client project. Set kind to ClientBinding, supply build identity and locators, and check stable IDs after each export. Keep credentials separate.
Use the failed request name and its assertion to locate the occurrence. From the project root, open `.evidence/delivery/implementation/manifest.json` to find a capability's slice key. Look up that key under `bySlice` in `bruno-tool-binding.json` for runnable prefixes and negative cases. `.evidence/delivery/implementation/triage.json` lists common failure causes.
