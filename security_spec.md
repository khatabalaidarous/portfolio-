# Security Specification — Owner-Only Portfolio

## 1. Data Invariants
1. Only the single document `/portfolio/main` may be created, read, updated, or deleted.
2. Anyone may `get` `/portfolio/main` so visitors can view the published portfolio.
3. Collection listing (`allow list`) is denied to prevent scraping.
4. Only a verified Google user whose `request.auth.token.email == 'khatabalaidarous@gmail.com'` AND `request.auth.token.email_verified == true` may `create`, `update`, or `delete` `/portfolio/main`.
5. `ownerId` must equal `request.auth.uid` on create and is immutable on update.
6. `createdAt` must equal `request.time` on create and is immutable on update. `updatedAt` must equal `request.time` on both create and update.
7. Every string field enforces strict `.size()` bounds; every array enforces `.size() <= MAX` and validates its first element type when non-empty.
8. Shadow / ghost fields are rejected on create (`keys().hasOnly(...)`) and update (`affectedKeys().hasOnly(...)`).
9. Document IDs must satisfy `isValidId(profileId)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars) AND `profileId == 'main'`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated Write**: Anonymous visitor sends `setDoc('/portfolio/main', validData)` → DENIED.
2. **Other Signed-In User**: Verified Google user `attacker@gmail.com` updates `/portfolio/main` → DENIED.
3. **Unverified Email Spoof**: User with `email: 'khatabalaidarous@gmail.com'` and `email_verified: false` attempts write → DENIED.
4. **Shadow / Ghost Field Create**: Owner creates `/portfolio/main` with extra field `isAdmin: true` → DENIED.
5. **Shadow / Ghost Field Update**: Owner updates `/portfolio/main` with extra field `hacked: true` → DENIED.
6. **Owner UID Spoofing**: Owner sets `ownerId: 'some-other-uid'` on create → DENIED.
7. **Owner UID Mutation**: Owner changes `ownerId` during update → DENIED.
8. **Fake Client Timestamp**: Owner sends `updatedAt: new Date('2020-01-01')` instead of `serverTimestamp()` → DENIED.
9. **Mutating createdAt**: Owner alters `createdAt` on update → DENIED.
10. **Oversized String Poisoning**: Owner writes `headline` longer than 240 chars → DENIED.
11. **Unbounded Array Poisoning**: Owner writes `skills` array with 61+ items or non-map first element → DENIED.
12. **Arbitrary Doc ID / List Scraping**: Any user runs `list('/portfolio')` or writes `/portfolio/other-id` → DENIED.
