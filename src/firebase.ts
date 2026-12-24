import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  initializeFirestore,
} from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../firebase-applet-config.json';
import { ProfileData } from './types/profile';

export const OWNER_EMAIL = 'khatabalaidarous@gmail.com';
export const PORTFOLIO_COLLECTION = 'portfolio';
export const PORTFOLIO_DOC_ID = 'main';

const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(
  app,
  {
    experimentalAutoDetectLongPolling: true,
  },
  firebaseConfig.firestoreDatabaseId
);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function isOfflineOrNetworkError(error: unknown): boolean {
  const message =
    error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code || '').toLowerCase()
      : '';

  return (
    code === 'unavailable' ||
    code === 'network-request-failed' ||
    code === 'auth/network-request-failed' ||
    message.includes('client is offline') ||
    message.includes('network-request-failed') ||
    message.includes('could not reach cloud firestore backend') ||
    message.includes('failed to get document because the client is offline')
  );
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return false;
  }
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (isOfflineOrNetworkError(error)) {
      return false;
    }
    return true;
  }
}

function clampString(value: string | undefined, maxLen: number): string {
  return (value ?? '').trim().slice(0, maxLen);
}

function sanitizeImageUrl(value: string | undefined): string {
  const trimmed = clampString(value, 500);
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return trimmed;
    }
    return '';
  } catch {
    return '';
  }
}

/**
 * Programmatically guarantees outgoing portfolio mutations strictly satisfy
 * firebase-blueprint.json bounds and allowed key constraints.
 */
export function sanitizeProfilePayload(profile: ProfileData) {
  return {
    name: clampString(profile.name, 120) || 'خطاب عبدالوهاب العيدروس',
    shortName: clampString(profile.shortName, 120) || 'خطاب عبدالوهاب العيدروس',
    roleTitle: clampString(profile.roleTitle, 160) || 'مهندس برمجيات',
    kicker: clampString(profile.kicker, 80),
    headline: clampString(profile.headline, 240) || 'أبني أنظمة ويب وتطبيقات سريعة ومتقنة.',
    leadBio: clampString(profile.leadBio, 400),
    location: clampString(profile.location, 120),
    availability: clampString(profile.availability, 120),
    email: clampString(profile.email, 180) || OWNER_EMAIL,
    phone: clampString(profile.phone, 40),
    portraitUrl: sanitizeImageUrl(profile.portraitUrl),
    workspaceUrl: sanitizeImageUrl(profile.workspaceUrl),
    aboutHeading: clampString(profile.aboutHeading, 200),
    aboutParagraphs: (profile.aboutParagraphs || [])
      .slice(0, 10)
      .map((p) => clampString(String(p), 1000)),
    principles: (profile.principles || []).slice(0, 10).map((item) => ({
      title: clampString(item.title, 120),
      description: clampString(item.description, 300),
    })),
    stats: (profile.stats || []).slice(0, 12).map((item) => ({
      id: clampString(item.id, 64),
      value: clampString(item.value, 40),
      label: clampString(item.label, 120),
    })),
    skills: (profile.skills || []).slice(0, 60).map((item) => ({
      id: clampString(item.id, 64),
      name: clampString(item.name, 120),
      category: item.category,
      level: item.level,
      levelLabel: item.levelLabel,
      years: Math.max(1, Math.min(50, Number(item.years) || 1)),
      summary: clampString(item.summary, 300),
    })),
    projects: (profile.projects || []).slice(0, 40).map((item) => ({
      id: clampString(item.id, 64),
      title: clampString(item.title, 160),
      category: item.category,
      year: clampString(item.year, 20),
      role: clampString(item.role, 120),
      client: clampString(item.client, 120),
      summary: clampString(item.summary, 400),
      details: clampString(item.details, 1200),
      outcome: clampString(item.outcome, 500),
      tools: (item.tools || []).slice(0, 15).map((t) => clampString(t, 60)),
      ...(item.imageUrl ? { imageUrl: clampString(item.imageUrl, 500) } : {}),
      ...(item.imageAlt ? { imageAlt: clampString(item.imageAlt, 200) } : {}),
      ...(typeof item.featured === 'boolean' ? { featured: item.featured } : {}),
      ...(item.linkUrl ? { linkUrl: clampString(item.linkUrl, 500) } : {}),
    })),
    experience: (profile.experience || []).slice(0, 30).map((item) => ({
      id: clampString(item.id, 64),
      period: clampString(item.period, 80),
      role: clampString(item.role, 160),
      organization: clampString(item.organization, 160),
      location: clampString(item.location, 120),
      summary: clampString(item.summary, 500),
    })),
    socials: (profile.socials || []).slice(0, 12).map((item) => ({
      id: clampString(item.id, 64),
      label: clampString(item.label, 80),
      url: clampString(item.url, 500),
    })),
  };
}
