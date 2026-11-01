# JANSAATHI Security Specification & Firestore Hardening Blueprint

## 1. Data Invariants

1. **User Data Isolation:** A citizen can only read, create, update, or delete their own `/users/{userId}`, `/users/{userId}/savedServices/*`, and `/users/{userId}/checklist/*` records. No citizen can read another citizen's bookmarked services, personal documents, or preferences.
2. **Citizen Anonymity & PII Protection:** No Aadhaar numbers, PAN numbers, OTPs, or confidential government document files are ever stored on the platform. Only boolean readiness flags (`hasDocument: true/false`) and display preferences are maintained.
3. **Admin Privilege Separation:** Administrative endpoints and collections (`/services` modifications, `/admins`, `/audit_logs`) can ONLY be written by authenticated administrators (`agatoruso5@gmail.com` or documents in `/admins/{uid}`). Regular users cannot modify government scheme data or audit logs.
4. **Public Directory Readability:** Published government services in `/services` can be read by all citizens (including unauthenticated guests) so that public service information remains accessible to everyone freely.
5. **Audit Log Immutability:** Audit logs can only be created by admins and cannot be updated or deleted by anyone once written.
6. **Input Bounds & Type Safety:** All string inputs are bounded (e.g. IDs <= 128 chars, titles <= 250 chars) to prevent Denial of Wallet and resource exhaustion attacks.

---

## 2. The "Dirty Dozen" Threat Payloads

The following 12 attack vectors are explicitly defended against:

1. **Payload 1 (ID Poisoning):** An attacker passes a 2KB garbage string as `{serviceId}` or `{userId}`. Blocked by `isValidId()` regex guard and size limit (`size() <= 128`).
2. **Payload 2 (Identity Spoofing in Bookmarks):** User B creates a bookmark in User A's subcollection `/users/user_A/savedServices/s1` with `userId: 'user_B'`. Blocked because `request.auth.uid == userId` must match path variable.
3. **Payload 3 (Orphaned Service ID):** User creates a saved service pointing to an empty or non-string service ID. Blocked by schema validator.
4. **Payload 4 (Citizen Service Tampering):** Non-admin authenticated user attempts `setDoc` on `/services/pm-kisan` modifying the official URL to a phishing domain. Blocked by `isAdmin()` check.
5. **Payload 5 (Admin Impersonation):** User tries creating `/admins/{attacker_uid}` to grant themselves admin privileges. Blocked by root deny and admin write rule.
6. **Payload 6 (Shadow Field Injection):** User updates user profile with `{ "role": "admin" }` or `{ "isVerified": true }`. Blocked by `hasOnly(['displayName', 'preferredLanguage', 'state', 'updatedAt'])`.
7. **Payload 7 (Audit Log Destruction):** Compromised token attempts to `deleteDoc` on `/audit_logs/log_123`. Blocked because `allow delete: if false` on audit logs.
8. **Payload 8 (PII Profile Snooping):** User A performs `list` or `get` on `/users/user_B`. Blocked because `isOwner(userId)` is enforced.
9. **Payload 9 (Unpublished Scheme Leaking):** Unauthenticated visitor attempts to list unpublished draft services where `isPublished == false`. Blocked by `resource.data.isPublished == true` on public reads.
10. **Payload 10 (Massive Payload Bomb):** An attacker sends 500KB text in `notes` or `titleHi`. Blocked by `size() <= max` string length limits in schema validators.
11. **Payload 11 (Timetravel Timestamp Forgery):** Attacker injects a fake past or future timestamp into `updatedAt`. Blocked by server timestamp validation where applicable.
12. **Payload 12 (Unauthenticated State Mutator):** Unauthenticated POST/PUT to user subcollections. Blocked by `isSignedIn()`.
