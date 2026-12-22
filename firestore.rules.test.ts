/**
 * Security Rules Verification Spec for /portfolio/main
 * Covers all 12 Dirty Dozen attack payloads documented in security_spec.md.
 * Run with @firebase/rules-unit-testing against the Firestore emulator when configured.
 */

export const OWNER_EMAIL = 'khatabalaidarous@gmail.com';
export const ATTACKER_EMAIL = 'visitor@example.com';

export const SECURITY_TEST_CASES = [
  { id: 1, name: 'Unauthenticated write denied', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Other signed-in user write denied', expected: 'PERMISSION_DENIED' },
  { id: 3, name: 'Unverified owner email spoof denied', expected: 'PERMISSION_DENIED' },
  { id: 4, name: 'Ghost field on create denied', expected: 'PERMISSION_DENIED' },
  { id: 5, name: 'Ghost field on update denied', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Spoofed ownerId on create denied', expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'Mutating ownerId on update denied', expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Client-supplied timestamp denied', expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'Mutating createdAt on update denied', expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Oversized headline (>240 chars) denied', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Unbounded skills array (>60 items) denied', expected: 'PERMISSION_DENIED' },
  { id: 12, name: 'List query on /portfolio & non-main doc write denied', expected: 'PERMISSION_DENIED' },
] as const;
