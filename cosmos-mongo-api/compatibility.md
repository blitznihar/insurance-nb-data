# Azure Cosmos DB for MongoDB API - Compatibility Guide

## ⚠️ CRITICAL: Cosmos DB is NOT 100% MongoDB Compatible

Azure Cosmos DB implements the MongoDB wire protocol but has key differences:

### Unsupported Features

1. **Aggregation Pipeline Limitations**
   - Maximum 30 stages (vs unlimited in MongoDB)
   - `$lookup` only works within same partition
   - `$graphLookup` not supported
   - Some operators like `$function` not supported

2. **Change Streams**
   - MongoDB change streams NOT available
   - Use Azure Cosmos DB Change Feed instead
   - Requires different client code

3. **Transactions**
   - Limited to single partition only
   - Cross-partition transactions not supported
   - Design schema to avoid this constraint

4. **Full-Text Search**
   - `$text` operator has different behavior
   - Limited language support
   - Use Azure AI Search for full-text instead

5. **Connection String Format**
```
   # MongoDB Atlas
   mongodb+srv://username:password@cluster.mongodb.net/database
   
   # Cosmos DB (different format)
   mongodb://account-name:key@account-name.mongo.cosmos.azure.com:10255/?ssl=true&replicaSet=globaldb&retrywrites=false
```

### Supported Features

✅ CRUD operations (find, insert, update, delete)
✅ Indexes (single-field, compound, TTL)
✅ Aggregation pipeline (with limits)
✅ Geo-spatial queries
✅ Partial updates ($set, $inc, etc.)
✅ Bulk operations

### Migration Checklist

- [ ] Review all aggregation queries for 30-stage limit
- [ ] Identify and redesign cross-partition $lookup operations
- [ ] Replace MongoDB change streams with Cosmos Change Feed
- [ ] Test all queries in Cosmos DB dev environment
- [ ] Update connection strings and pooling configuration
- [ ] Set appropriate RU capacity per collection
- [ ] Configure partition keys strategically