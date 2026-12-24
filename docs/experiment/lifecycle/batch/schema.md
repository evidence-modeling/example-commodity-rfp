# E11 Batch wire schema (`demand-read-batch/v1`)

## Invocation

```sh
node scripts/demand-read.mjs ROOT ROLE --batch JSON
```

`ROLE` is one of `product`, `backend`, `frontend`, or `acceptance`. `JSON` is either an array of items or an object with the following form. JSON object property order is irrelevant; the `items` array order is not.

```json
{
  "items": [
    {"key": "ref:impact.json#/status", "page": 1},
    {"key": "start", "page": 1}
  ],
  "maxItems": 128,
  "maxItemBytes": 8192,
  "maxTotalBytes": 65536
}
```

`page` defaults to `1` when omitted. The frozen defaults are 128 items, 8,192 bytes per item, and 65,536 bytes per response. A caller may lower a limit but may not exceed the frozen maximum. Limits are measured on the exact UTF-8 page bytes that single-read returns, including a page header where present. Duplicate responses each count against `maxTotalBytes` even when served from the validated in-batch cache.

## Response

The process writes one JSON envelope followed by `\n` and appends one audit row for every item. The envelope is ordered by `items` and has this shape:

```json
{
  "schema": "demand-read-batch/v1",
  "role": "product",
  "fingerprint": "<64 lowercase hex characters>",
  "items": [
    {
      "key": "ref:impact.json#/status",
      "page": 1,
      "status": "ok",
      "ok": true,
      "sha256": "<sha256 of content bytes>",
      "bytes": 6,
      "content": "true\n",
      "cacheHit": false
    },
    {
      "key": "ref:missing.json",
      "page": 1,
      "status": "failed",
      "ok": false,
      "sha256": null,
      "bytes": 0,
      "error": {"code": "unknown_key", "message": "发布物不在白名单"}
    }
  ],
  "totalBytes": 6,
  "cacheHits": 0
}
```

Success `bytes` and `sha256` are computed from `content` encoded as UTF-8 and are independently verifiable. Failed items have no `content`; their `bytes` is zero and their `error` is explicit. A failure does not abort later items.

Stable failure codes are:

| Code | Meaning |
| --- | --- |
| `invalid_key` | Missing, malformed, control-containing, or overlong key. |
| `invalid_page` | Page is not a positive integer in the accepted range. |
| `unknown_key` | Key is not a published/manifest-listed reference or its JSON pointer is absent. |
| `invalid_reference` | JSON pointer syntax is invalid. |
| `page_out_of_range` | Requested page is beyond the selected value's pages. |
| `item_bytes_limit` | Exact page exceeds `maxItemBytes`. |
| `total_bytes_limit` | Adding this exact page would exceed `maxTotalBytes`. |
| `read_failed` | Frozen publication could not be read safely. |

## Fingerprint and cache audit

`fingerprint` is SHA-256 over canonical JSON containing `schema`, `role`, both effective byte limits, and the ordered per-item tuple `{key,page,status,sha256,bytes,error-code?}`. It excludes content and `cacheHit`, so a replay has the same fingerprint whether a repeated item was read or reused. `cacheHits` counts exact repeated `key + page` successes in this invocation.

`reads.jsonl` keeps the single-read row shape unchanged. Batch rows add `mode: "batch"`, zero-based `index`, `status`, `cacheHit`, and `fingerprint`; `bytes`, `sha256`, and `ok` describe the item content rather than the JSON envelope. A hit is logged only after the first item has successfully been read and passed both byte checks. Failed or over-limit items are never cached.
