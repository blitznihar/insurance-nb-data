// Connect to MongoDB
db = db.getSiblingDB('underwriting');

// === CUSTOMERS COLLECTION ===
db.customers.createIndex(
  { "ssn_hash": 1 },
  { unique: true, name: "idx_ssn_hash" }
);

db.customers.createIndex(
  { "email": 1 },
  { name: "idx_email", collation: { locale: "en", strength: 2 } }
);

db.customers.createIndex(
  { "created_at": -1 },
  { name: "idx_created_at" }
);

db.customers.createIndex(
  { "deleted_at": 1 },
  { name: "idx_deleted_at", partialFilterExpression: { "deleted_at": { $exists: true } } }
);

// === APPLICATIONS COLLECTION ===
db.applications.createIndex(
  { "customer_id": 1, "created_at": -1 },
  { name: "idx_customer_apps" }
);

db.applications.createIndex(
  { "status": 1, "created_at": -1 },
  { name: "idx_status_created" }
);

// === UNDERWRITING_THREADS COLLECTION ===
db.underwriting_threads.createIndex(
  { "thread_id": 1 },
  { unique: true, name: "idx_thread_id" }
);

db.underwriting_threads.createIndex(
  { "customer_id": 1, "created_at": -1 },
  { name: "idx_customer_threads" }
);

// TTL index - auto-delete threads after 30 days
db.underwriting_threads.createIndex(
  { "created_at": 1 },
  { expireAfterSeconds: 2592000, name: "idx_thread_ttl" }  // 30 days
);

// === DECISIONS COLLECTION ===
db.decisions.createIndex(
  { "customer_id": 1, "created_at": -1 },
  { name: "idx_customer_decisions" }
);

db.decisions.createIndex(
  { "tier": 1, "decision": 1, "created_at": -1 },
  { name: "idx_tier_reporting" }
);

db.decisions.createIndex(
  { "thread_id": 1 },
  { unique: true, name: "idx_thread_decision" }
);

// === AUDIT_EVENTS COLLECTION ===
db.audit_events.createIndex(
  { "timestamp": -1 },
  { name: "idx_audit_timestamp" }
);

db.audit_events.createIndex(
  { "customer_id": 1, "timestamp": -1 },
  { name: "idx_audit_customer" }
);

db.audit_events.createIndex(
  { "event_type": 1, "timestamp": -1 },
  { name: "idx_audit_event_type" }
);

// Immutable signature for tamper detection
db.audit_events.createIndex(
  { "immutable_signature": 1 },
  { unique: true, name: "idx_audit_signature" }
);

print("Indexes created successfully");