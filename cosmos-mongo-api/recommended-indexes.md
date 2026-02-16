# Cosmos DB MongoDB API - Indexing Best Practices

## Default Behavior

Cosmos DB auto-indexes ALL fields by default (unlike MongoDB).
This increases RU costs for writes but improves read performance.

## Recommended Index Policy

### Customers Collection
```json
{
  "indexingMode": "consistent",
  "automatic": true,
  "includedPaths": [
    { "path": "/ssn_hash/*" },
    { "path": "/email/*" },
    { "path": "/created_at/*" }
  ],
  "excludedPaths": [
    { "path": "/pii_encrypted/*" },  // Never queried, exclude to save RU
    { "path": "/address/*" }
  ]
}
```

### Decisions Collection
```json
{
  "indexingMode": "consistent",
  "automatic": true,
  "includedPaths": [
    { "path": "/customer_id/*" },
    { "path": "/tier/*" },
    { "path": "/decision/*" },
    { "path": "/created_at/*" }
  ],
  "excludedPaths": [
    { "path": "/explanation/*" },  // Large text, never filtered
    { "path": "/top_factors/*" }
  ]
}
```

## Composite Indexes

Cosmos DB supports composite indexes for multi-field queries:
```json
{
  "compositeIndexes": [
    [
      { "path": "/tier", "order": "ascending" },
      { "path": "/created_at", "order": "descending" }
    ],
    [
      { "path": "/customer_id", "order": "ascending" },
      { "path": "/created_at", "order": "descending" }
    ]
  ]
}
```

## TTL Indexes
```json
{
  "ttl": 2592000  // 30 days in seconds
}
```

Applied to `underwriting_threads` to auto-delete old conversations.