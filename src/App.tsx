import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { EditProfileDrawer } from './components/EditProfileDrawer';
import { Experience } from './components/Experience';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OwnerAuthModal } from './components/OwnerAuthModal';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { DEFAULT_PROFILE } from './data/defaultProfile';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  OWNER_EMAIL,
  PORTFOLIO_COLLECTION,
  PORTFOLIO_DOC_ID,
  sanitizeProfilePayload,
  testConnection,
} from './firebase';
import { ProfileData, ProjectItem } from './types/profile';

const THEME_STORAGE_KEY = 'khatab_portfolio_theme_v1';

function loadSavedTheme(): boolean {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light') return false;
    return true;
  } catch {
    return true;
  }
}

const MARQUEE_ITEMS = [
  'مهندس برمجيات',
  'مطور ويب أمامي وخلفي',
  'Flutter & Dart',
  'Laravel & PHP',
  'ASP.NET & C#',
  'Python',
  'C++',
  'MySQL & SQL Server',
];

function mergeProfile(data: Partial<ProfileData>): ProfileData {
  return {
    ...DEFAULT_PROFILE,
    ...data,
    stats: Array.isArray(data.stats) ? data.stats : DEFAULT_PROFILE.stats,
    skills: Array.isArray(data.skills) ? data.skills : DEFAULT_PROFILE.skills,
    projects: Array.isArray(data.projects) ? data.projects : DEFAULT_PROFILE.projects,
    experience: Array.isArray(data.experience)
      ? data.experience
      : DEFAULT_PROFILE.experience,
    socials: Array.isArray(data.socials) ? data.socials : DEFAULT_PROFILE.socials,
    aboutParagraphs: Array.isArray(data.aboutParagraphs)
      ? data.aboutParagraphs
      : DEFAULT_PROFILE.aboutParagraphs,
    principles: Array.isArray(data.principles)
      ? data.principles
      : DEFAULT_PROFILE.principles,
  };
}

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [hasRemoteDoc, setHasRemoteDoc] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isDark, setIsDark] = useState<boolean>(loadSavedTheme);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const isOwner = Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === OWNER_EMAIL
  );

  useEffect(() => {
    void testConnection();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  // Load published portfolio from Firestore once on mount (public get, no list query)
  useEffect(() => {
    let active = true;
    const loadProfile = async () => {
      const path = `${PORTFOLIO_COLLECTION}/${PORTFOLIO_DOC_ID}`;
      try {
        const snapshot = await getDoc(doc(db, PORTFOLIO_COLLECTION, PORTFOLIO_DOC_ID));
        if (!active) return;
        if (snapshot.exists()) {
          setHasRemoteDoc(true);
          setProfile(mergeProfile(snapshot.data() as Partial<ProfileData>));
        } else {
          setHasRemoteDoc(false);
        }
      } catch (error) {
        if (!active) return;
        try {
          handleFirestoreError(error, OperationType.GET, path);
        } catch {
          // Gracefully keep rendering DEFAULT_PROFILE if network/offline error occurs
        }
      }
    };
    void loadProfile();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.title = `${profile.name} — الملف الشخصي`;
  }, [profile.name]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  const handleOpenManage = () => {
    setSaveError('');
    if (isOwner) {
      setEditorOpen(true);
    } else {
      setAuthModalOpen(true);
    }
  };

  const handleSaveProfile = async (nextProfile: ProfileData) => {
    if (!isOwner || !user) {
      setAuthModalOpen(true);
      return;
    }

    setSaving(true);
    setSaveError('');
    const path = `${PORTFOLIO_COLLECTION}/${PORTFOLIO_DOC_ID}`;
    const docRef = doc(db, PORTFOLIO_COLLECTION, PORTFOLIO_DOC_ID);
    const cleanPayload = sanitizeProfilePayload(nextProfile);

    try {
      if (hasRemoteDoc) {
        await updateDoc(docRef, {
          ...cleanPayload,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(docRef, {
          ...cleanPayload,
          ownerId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setHasRemoteDoc(true);
      }
      setProfile(mergeProfile(cleanPayload));
      setEditorOpen(false);
    } catch (error) {
      setSaveError('تعذر حفظ التعديلات. تأكد من تسجيل الدخول بحساب المالك الموثّق.');
      try {
        handleFirestoreError(
          error,
          hasRemoteDoc ? OperationType.UPDATE : OperationType.CREATE,
          path
        );
      } catch {
        // Error logged structurally inside handleFirestoreError
      }
    } finally {
      setSaving(false);
    }
  };

  const handleResetProfile = async () => {
    if (!isOwner || !user) {
      setAuthModalOpen(true);
      return;
    }

    setSaving(true);
    setSaveError('');
    const path = `${PORTFOLIO_COLLECTION}/${PORTFOLIO_DOC_ID}`;
    const docRef = doc(db, PORTFOLIO_COLLECTION, PORTFOLIO_DOC_ID);

    try {
      if (hasRemoteDoc) {
        await deleteDoc(docRef);
        setHasRemoteDoc(false);
      }
      setProfile(DEFAULT_PROFILE);
      setEditorOpen(false);
    } catch (error) {
      setSaveError('تعذر استعادة الإعدادات الافتراضية.');
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        // Logged
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setEditorOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F6F4] dark:bg-[#070709] text-[#0E0E10] dark:text-[#F4F4F5] flex flex-col overflow-x-clip transition-colors duration-200">
      <Header brandName={profile.shortName} />

      <main className="flex-1">
        <Hero
          profile={profile}
          isDark={isDark}
          isOwner={isOwner}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenEditor={handleOpenManage}
        />

        {/* Subtle editorial marquee ribbon divider */}
        <div
          className="border-y border-[#E4E4E7] dark:border-[#1E1E24] bg-white dark:bg-[#0B0B0E] py-4 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="flex w-max animate-marquee-rtl items-center gap-12 text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
              (phrase, idx) => (
                <span key={idx} className="inline-flex items-center gap-12">
                  <span>{phrase}</span>
                  <span className="text-[#2563EB] dark:text-[#3B82F6]">·</span>
                </span>
              )
            )}
          </div>
        </div>

        <About profile={profile} />
        <Skills skills={profile.skills} />
        <Projects
          projects={profile.projects}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <Experience experience={profile.experience} />
        <Contact profile={profile} />
      </main>

      <footer className="border-t border-[#E4E4E7] dark:border-[#1E1E24] bg-[#F6F6F4] dark:bg-[#070709] py-8">
        <div className="mx-auto max-w-[1220px] px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A] dark:text-[#A1A1AA]">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {profile.name}. جميع الحقوق محفوظة.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#about"
              className="hover:text-[#0E0E10] dark:hover:text-white transition-colors whitespace-nowrap"
            >
              من أنا
            </a>
            <a
              href="#skills"
              className="hover:text-[#0E0E10] dark:hover:text-white transition-colors whitespace-nowrap"
            >
              المهارات
            </a>
            <a
              href="#projects"
              className="hover:text-[#0E0E10] dark:hover:text-white transition-colors whitespace-nowrap"
            >
              الأعمال
            </a>
            <button
              type="button"
              onClick={handleOpenManage}
              className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isOwner ? 'تعديل الملف' : 'دخول المالك'}</span>
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <OwnerAuthModal
        open={authModalOpen}
        user={user}
        isOwner={isOwner}
        onClose={() => setAuthModalOpen(false)}
        onAuthorized={() => setEditorOpen(true)}
      />

      {isOwner ? (
        <EditProfileDrawer
          open={editorOpen}
          profile={profile}
          saving={saving}
          saveError={saveError}
          onClose={() => setEditorOpen(false)}
          onSave={handleSaveProfile}
          onReset={handleResetProfile}
          onSignOut={handleSignOut}
        />
      ) : null}
    </div>
  );
}
