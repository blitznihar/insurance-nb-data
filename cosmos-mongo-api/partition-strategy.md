# Partition Key Strategy for Cosmos DB

Partition keys are critical for Cosmos DB performance and cost.

## Chosen Partition Keys

| Collection | Partition Key | Rationale |
|------------|---------------|-----------|
| **customers** | `/ssn_hash` | Even distribution, natural shard key, high cardinality |
| **applications** | `/customer_id` | Co-locate all apps for one customer, efficient queries |
| **underwriting_threads** | `/customer_id` | Co-locate thread with customer data |
| **decisions** | `/customer_id` | Co-locate decisions with customer |
| **audit_events** | `/customer_id` | Query patterns prioritize per-customer audits |

## Design Principles

1. **High Cardinality**: Choose keys with many unique values (avoid boolean, enum)
2. **Even Distribution**: Avoid hotspots (e.g., don't partition by `status` if 90% are "active")
3. **Query Patterns**: Partition key should appear in most queries to avoid cross-partition queries
4. **Co-location**: Related data in same partition for cheaper queries

## Cross-Partition Query Implications

Queries without partition key in WHERE clause are expensive:
```javascript
// EXPENSIVE - Cross-partition query
db.decisions.find({ "tier": "Preferred Plus" });  // Scans all partitions

// CHEAP - Single-partition query
db.decisions.find({ "customer_id": "cust_123", "tier": "Preferred Plus" });
```

## RU Cost Examples

- Single partition query: ~5 RU
- Cross-partition query (10 partitions): ~50 RU
- **Cost difference**: 10x

**Design Rule**: Always include partition key in queries when possible.