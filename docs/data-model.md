# Evyplex: Data Model

![data model](diagrams/evyplex-3-data-model.png)



| Entity | Purpose | Key fields |
|---|---|---|
| Framework | A compliance framework template | id, name, version |
| Control | A control inside a framework | id (for example CC8.1), title |
| EvidenceRule | A check mapped to a control | check, severity, params |
| ReleaseScope | What is being evidenced | project_key, fix_version or period, framework |
| TraceChain | One work item's chain | work_item_key, completeness, built_at |
| TraceLink | One link in a chain | type, ref, status, evidence_url, captured_at |
| Gap | A failed rule | rule, severity, status, owner, justification |
| Snapshot | A frozen, hashed copy | frozen_at, frozen_by, sha256, evidence_page_url |

**Gap status machine:**

```
 open --fix + rebuild--> resolved
  |  --accept risk (justification required)--> accepted_risk
  |  (rebuild finds the link) --> resolved automatically
```

**Storage:** Forge SQL (relational queries, coverage maths). Snapshot JSON may be large; store it in chunks if Forge SQL row or KVS value limits require it. Check the limits in M0.

---

