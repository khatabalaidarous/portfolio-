import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { LogOut, Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '../firebase';
import { SafeImage } from './SafeImage';
import {
  ProfileData,
  ProjectCategory,
  SkillCategory,
  SkillItem,
} from '../types/profile';

const PRESET_PORTRAITS = [
  {
    label: 'التصميم التقني',
    url: '/assets/aistudio/1794776576314_11196d35.jpg',
  },
  {
    label: 'الصورة الشخصية',
    url: '/assets/aistudio/1794602132220_2_78aba77c.jpg',
  },
  {
    label: 'مساحة العمل',
    url: '/src/assets/images/workspace_editorial_1797959361225.jpg',
  },
];

interface EditProfileDrawerProps {
  open: boolean;
  profile: ProfileData;
  saving?: boolean;
  saveError?: string;
  onClose: () => void;
  onSave: (nextProfile: ProfileData) => Promise<void>;
  onReset: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

const LEVEL_LABELS: Record<1 | 2 | 3 | 4 | 5, SkillItem['levelLabel']> = {
  1: 'أساسي',
  2: 'متوسط',
  3: 'جيد جداً',
  4: 'متقدم',
  5: 'خبير',
};

const SKILL_CATEGORIES: SkillCategory[] = [
  'التصميم وتطوير الويب',
  'الأطر والتقنيات',
  'لغات البرمجة',
  'قواعد البيانات',
];

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'الويب والمنصات',
  'تطبيقات الجوال',
  'الهوية وتجربة المستخدم',
];

export function EditProfileDrawer({
  open,
  profile,
  saving = false,
  saveError = '',
  onClose,
  onSave,
  onReset,
  onSignOut,
}: EditProfileDrawerProps) {
  const [draft, setDraft] = useState<ProfileData>(profile);
  const [activeTab, setActiveTab] = useState<
    'identity' | 'skills' | 'projects' | 'experience'
  >('identity');

  // New skill state
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] =
    useState<SkillCategory>('الأطر والتقنيات');
  const [newSkillLevel, setNewSkillLevel] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [newSkillYears, setNewSkillYears] = useState(2);
  const [newSkillSummary, setNewSkillSummary] = useState('');

  // New project state
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectCategory, setNewProjectCategory] =
    useState<ProjectCategory>('الويب والمنصات');
  const [newProjectYear, setNewProjectYear] = useState(
    String(new Date().getFullYear())
  );
  const [newProjectTools, setNewProjectTools] = useState('');
  const [newProjectSummary, setNewProjectSummary] = useState('');

  // Image upload state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageError, setImageError] = useState('');

  useEffect(() => {
    if (open) {
      setDraft(profile);
      setImageError('');
    }
  }, [open, profile]);

  const handleUploadImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setImageError('يرجى اختيار ملف صورة صالح (JPG أو PNG أو WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError('حجم الصورة يجب أن يكون أقل من 5 ميجابايت.');
      return;
    }

    setImageError('');
    setUploadingImage(true);
    try {
      const safeExt = file.name.split('.').pop()?.replace(/[^a-zA-Z0-9]/g, '') || 'jpg';
      const storageRef = ref(storage, `portfolio/portrait_${Date.now()}.${safeExt}`);
      await uploadBytes(storageRef, file, { contentType: file.type });
      const downloadUrl = await getDownloadURL(storageRef);
      if (downloadUrl.length > 500) {
        setImageError('رابط الصورة الناتج طويل جداً. يمكنك استخدام رابط خارجي مختصر.');
        return;
      }
      setDraft((prev) => ({ ...prev, portraitUrl: downloadUrl }));
    } catch {
      setImageError(
        'تعذر رفع الصورة مباشرة. تأكد من تفعيل Firebase Storage، أو الصق رابط صورة مباشر (https://...) أو اختر من الصور الجاهزة.'
      );
    } finally {
      setUploadingImage(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleAddSkill = () => {
    if (!newSkillName.trim()) return;
    const item: SkillItem = {
      id: `sk-${Date.now()}`,
      name: newSkillName.trim(),
      category: newSkillCategory,
      level: newSkillLevel,
      levelLabel: LEVEL_LABELS[newSkillLevel],
      years: Math.max(1, Number(newSkillYears) || 1),
      summary:
        newSkillSummary.trim() || 'تطبيق عملي ضمن المشاريع والأنظمة البرمجية.',
    };
    setDraft((prev) => ({ ...prev, skills: [item, ...prev.skills] }));
    setNewSkillName('');
    setNewSkillSummary('');
  };

  const handleRemoveSkill = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  };

  const handleAddProject = () => {
    if (!newProjectTitle.trim()) return;
    const toolsList = newProjectTools
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    setDraft((prev) => ({
      ...prev,
      projects: [
        {
          id: `pr-${Date.now()}`,
          title: newProjectTitle.trim(),
          category: newProjectCategory,
          year: newProjectYear.trim() || String(new Date().getFullYear()),
          role: prev.roleTitle,
          client: 'مشروع شخصي / عميل',
          summary:
            newProjectSummary.trim() ||
            'مشروع برمجي متكامل مصمم بعناية مع التركيز على الأداء وسهولة الاستخدام.',
          details:
            newProjectSummary.trim() ||
            'تم تحليل المتطلبات وتصميم المعمارية وتنفيذ الواجهة الأمامية والخلفية وربط قاعدة البيانات.',
          outcome: 'تسليم مستقر وأداء سلس يلبي احتياجات المستخدمين.',
          tools: toolsList.length > 0 ? toolsList : ['Full-Stack'],
        },
        ...prev.projects,
      ],
    }));
    setNewProjectTitle('');
    setNewProjectTools('');
    setNewProjectSummary('');
  };

  const handleRemoveProject = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const handleUpdateExperience = (
    id: string,
    field: 'period' | 'role' | 'organization' | 'location' | 'summary',
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    }));
  };

  const handleAddExperience = () => {
    setDraft((prev) => ({
      ...prev,
      experience: [
        {
          id: `exp-${Date.now()}`,
          period: '2026 — الآن',
          role: 'المسمى الوظيفي الجديد',
          organization: 'اسم الجهة أو الشركة',
          location: 'عن بُعد',
          summary: 'نبذة مختصرة عن المسؤوليات وأبرز الإنجازات.',
        },
        ...prev.experience,
      ],
    }));
  };

  const handleRemoveExperience = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  };

  const handleSave = async () => {
    await onSave(draft);
  };

  const fieldClasses =
    'w-full px-3 rounded-lg bg-white dark:bg-[#0B0B0F] border border-[#D4D4D8] dark:border-[#27272E] text-sm text-[#0E0E10] dark:text-white focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6]';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm no-print"
      role="dialog"
      aria-modal="true"
      aria-label="تخصيص وتعديل الملف الشخصي"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-white dark:bg-[#101015] text-[#0E0E10] dark:text-[#F4F4F5] border-r border-[#E4E4E7] dark:border-[#222228] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E4E4E7] dark:border-[#1E1E26] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0E0E10] dark:text-white">
              تخصيص الملف الشخصي
            </h2>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
              تُحفظ التعديلات تلقائياً على جهازك وتظهر فوراً.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق لوحة التعديل"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg hover:bg-[#F4F4F5] dark:hover:bg-white/10 text-[#0E0E10] dark:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 pb-3 border-b border-[#E4E4E7] dark:border-[#1E1E26] overflow-x-auto">
          <div className="inline-flex items-center gap-1 p-1 bg-[#EFEFED] dark:bg-[#18181F] rounded-lg">
            {(
              [
                { id: 'identity', label: 'البيانات' },
                { id: 'skills', label: 'المهارات' },
                { id: 'projects', label: 'المشاريع' },
                { id: 'experience', label: 'الخبرات' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 h-9 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-[#2563EB] text-[#0E0E10] dark:text-white shadow-xs'
                    : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E10] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {activeTab === 'identity' ? (
            <>
              {/* Profile / Hero Image Control */}
              <div className="p-4 rounded-xl bg-[#F6F6F4] dark:bg-[#16161D] border border-[#E4E4E7] dark:border-[#252530] space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-20 aspect-[3/4] shrink-0 rounded-xl overflow-hidden bg-[#08111E] border border-[#E4E4E7] dark:border-[#27272E]">
                    <SafeImage
                      src={draft.portraitUrl}
                      alt="معاينة الصورة"
                      fallbackTitle="صورة"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-2.5">
                    <p className="text-xs font-semibold text-[#0E0E10] dark:text-white">
                      صورة الملف الشخصي
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => {
                          void handleUploadImage(e);
                        }}
                        className="sr-only"
                      />
                      <button
                        type="button"
                        disabled={uploadingImage}
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-xs font-medium cursor-pointer whitespace-nowrap"
                      >
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{uploadingImage ? 'جاري الرفع...' : 'رفع من الجهاز'}</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {PRESET_PORTRAITS.map((preset) => {
                        const selected = draft.portraitUrl === preset.url;
                        return (
                          <button
                            key={preset.url}
                            type="button"
                            onClick={() => {
                              setImageError('');
                              setDraft((prev) => ({ ...prev, portraitUrl: preset.url }));
                            }}
                            className={`px-2.5 h-7 text-[11px] font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                              selected
                                ? 'bg-[#2563EB]/12 border-[#2563EB] text-[#2563EB] dark:text-[#60A5FA]'
                                : 'bg-white dark:bg-[#0B0B0F] border-[#D4D4D8] dark:border-[#27272E] text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E10] dark:hover:text-white'
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#52525B] dark:text-[#A1A1AA] mb-1">
                    أو الصق رابط الصورة مباشرة (https://...)
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={draft.portraitUrl}
                    onChange={(e) => {
                      setImageError('');
                      setDraft((prev) => ({ ...prev, portraitUrl: e.target.value }));
                    }}
                    placeholder="https://example.com/photo.jpg"
                    className={`${fieldClasses} h-9 text-xs text-right font-mono`}
                  />
                </div>

                {imageError ? (
                  <p role="alert" className="text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                    {imageError}
                  </p>
                ) : null}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5">
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        name: e.target.value,
                        shortName: e.target.value,
                      }))
                    }
                    className={`${fieldClasses} h-10`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5">
                    المسمى المهني
                  </label>
                  <input
                    type="text"
                    value={draft.roleTitle}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, roleTitle: e.target.value }))
                    }
                    className={`${fieldClasses} h-10`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5">
                  العنوان الرئيسي (في الواجهة)
                </label>
                <textarea
                  rows={2}
                  value={draft.headline}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, headline: e.target.value }))
                  }
                  className={`${fieldClasses} py-2.5`}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5">
                  نبذة تعريفية قصيرة
                </label>
                <textarea
                  rows={3}
                  value={draft.leadBio}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, leadBio: e.target.value }))
                  }
                  className={`${fieldClasses} py-2.5`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    value={draft.email}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className={`${fieldClasses} h-10 text-right`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5">
                    رقم واتساب (مع مفتاح الدولة)
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={draft.phone}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="+967 770 000 000"
                    className={`${fieldClasses} h-10 text-right font-mono tabular-nums`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5">
                  الموقع / نطاق العمل
                </label>
                <input
                  type="text"
                  value={draft.location}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, location: e.target.value }))
                  }
                  className={`${fieldClasses} h-10`}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5">
                  الفقرة الأولى من قسم «من أنا»
                </label>
                <textarea
                  rows={3}
                  value={draft.aboutParagraphs[0] || ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      aboutParagraphs: [
                        e.target.value,
                        prev.aboutParagraphs[1] || '',
                      ],
                    }))
                  }
                  className={`${fieldClasses} py-2.5`}
                />
              </div>
            </>
          ) : null}

          {activeTab === 'skills' ? (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-[#F6F6F4] dark:bg-[#16161D] border border-[#E4E4E7] dark:border-[#252530] space-y-3">
                <p className="text-sm font-semibold text-[#0E0E10] dark:text-white">
                  إضافة مهارة جديدة
                </p>
                <input
                  type="text"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="اسم المهارة (مثال: Docker أو Vue.js أو Java)"
                  className={`${fieldClasses} h-10`}
                />
                <div className="grid grid-cols-3 gap-2">
                  <select
                    value={newSkillCategory}
                    onChange={(e) =>
                      setNewSkillCategory(e.target.value as SkillCategory)
                    }
                    className={`${fieldClasses} h-10 px-2 text-xs`}
                  >
                    {SKILL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <select
                    value={newSkillLevel}
                    onChange={(e) =>
                      setNewSkillLevel(
                        Number(e.target.value) as 1 | 2 | 3 | 4 | 5
                      )
                    }
                    className={`${fieldClasses} h-10 px-2 text-xs`}
                  >
                    <option value={5}>خبير (5/5)</option>
                    <option value={4}>متقدم (4/5)</option>
                    <option value={3}>جيد جداً (3/5)</option>
                    <option value={2}>متوسط (2/5)</option>
                    <option value={1}>أساسي (1/5)</option>
                  </select>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={newSkillYears}
                    onChange={(e) => setNewSkillYears(Number(e.target.value))}
                    aria-label="سنوات الخبرة"
                    className={`${fieldClasses} h-10 text-xs tabular-nums`}
                  />
                </div>
                <input
                  type="text"
                  value={newSkillSummary}
                  onChange={(e) => setNewSkillSummary(e.target.value)}
                  placeholder="وصف مختصر لكيفية استخدامك لهذه المهارة"
                  className={`${fieldClasses} h-10`}
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="inline-flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>إضافة للقائمة</span>
                </button>
              </div>

              <div className="divide-y divide-[#E4E4E7] dark:divide-[#1E1E26] border-t border-[#E4E4E7] dark:border-[#1E1E26]">
                {draft.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0E0E10] dark:text-white truncate">
                        {skill.name}
                      </p>
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
                        {skill.category} · {skill.levelLabel} · {skill.years} سنوات
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill.id)}
                      aria-label={`حذف مهارة ${skill.name}`}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#71717A] hover:text-[#EF4444] hover:bg-[#FEE2E2]/40 dark:hover:bg-[#EF4444]/10 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {activeTab === 'projects' ? (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-[#F6F6F4] dark:bg-[#16161D] border border-[#E4E4E7] dark:border-[#252530] space-y-3">
                <p className="text-sm font-semibold text-[#0E0E10] dark:text-white">
                  إضافة مشروع جديد
                </p>
                <input
                  type="text"
                  value={newProjectTitle}
                  onChange={(e) => setNewProjectTitle(e.target.value)}
                  placeholder="عنوان المشروع"
                  className={`${fieldClasses} h-10`}
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newProjectCategory}
                    onChange={(e) =>
                      setNewProjectCategory(e.target.value as ProjectCategory)
                    }
                    className={`${fieldClasses} h-10 px-2 text-xs`}
                  >
                    {PROJECT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={newProjectYear}
                    onChange={(e) => setNewProjectYear(e.target.value)}
                    placeholder="السنة"
                    className={`${fieldClasses} h-10 text-xs font-mono tabular-nums`}
                  />
                </div>
                <input
                  type="text"
                  value={newProjectTools}
                  onChange={(e) => setNewProjectTools(e.target.value)}
                  placeholder="التقنيات المستخدمة مفصولة بفاصلة (مثال: Flutter, Laravel, MySQL)"
                  className={`${fieldClasses} h-10 text-xs`}
                />
                <textarea
                  rows={2}
                  value={newProjectSummary}
                  onChange={(e) => setNewProjectSummary(e.target.value)}
                  placeholder="نبذة مختصرة عن المشروع والنتيجة"
                  className={`${fieldClasses} py-2.5 text-xs`}
                />
                <button
                  type="button"
                  onClick={handleAddProject}
                  className="inline-flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>إضافة المشروع</span>
                </button>
              </div>

              <div className="divide-y divide-[#E4E4E7] dark:divide-[#1E1E26] border-t border-[#E4E4E7] dark:border-[#1E1E26]">
                {draft.projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0E0E10] dark:text-white truncate">
                        {proj.title}
                      </p>
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5 truncate">
                        {proj.category} · {proj.year} · {proj.tools.join(', ')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveProject(proj.id)}
                      aria-label={`حذف مشروع ${proj.title}`}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#71717A] hover:text-[#EF4444] hover:bg-[#FEE2E2]/40 dark:hover:bg-[#EF4444]/10 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {activeTab === 'experience' ? (
            <div className="space-y-5">
              <button
                type="button"
                onClick={handleAddExperience}
                className="inline-flex items-center justify-center gap-1.5 h-10 px-4 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>إضافة خبرة مهنية</span>
              </button>

              {draft.experience.map((exp) => (
                <div
                  key={exp.id}
                  className="p-4 rounded-xl bg-[#F6F6F4] dark:bg-[#16161D] border border-[#E4E4E7] dark:border-[#252530] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={exp.period}
                      onChange={(e) =>
                        handleUpdateExperience(exp.id, 'period', e.target.value)
                      }
                      className={`${fieldClasses} h-9 text-xs font-mono tabular-nums w-40`}
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveExperience(exp.id)}
                      aria-label="حذف الخبرة"
                      className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#71717A] hover:text-[#EF4444] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) =>
                      handleUpdateExperience(exp.id, 'role', e.target.value)
                    }
                    placeholder="المسمى الوظيفي"
                    className={`${fieldClasses} h-10`}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={exp.organization}
                      onChange={(e) =>
                        handleUpdateExperience(
                          exp.id,
                          'organization',
                          e.target.value
                        )
                      }
                      placeholder="الجهة"
                      className={`${fieldClasses} h-10 text-xs`}
                    />
                    <input
                      type="text"
                      value={exp.location}
                      onChange={(e) =>
                        handleUpdateExperience(
                          exp.id,
                          'location',
                          e.target.value
                        )
                      }
                      placeholder="الموقع"
                      className={`${fieldClasses} h-10 text-xs`}
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={exp.summary}
                    onChange={(e) =>
                      handleUpdateExperience(exp.id, 'summary', e.target.value)
                    }
                    placeholder="وصف مختصر للدور والإنجازات"
                    className={`${fieldClasses} py-2.5 text-xs`}
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-[#E4E4E7] dark:border-[#1E1E26] bg-[#FAFAFA] dark:bg-[#0D0D11] space-y-3">
          {saveError ? (
            <p role="alert" className="text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
              {saveError}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  void onReset();
                }}
                className="inline-flex items-center gap-1.5 h-10 px-2.5 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E10] dark:hover:text-white cursor-pointer whitespace-nowrap disabled:opacity-50"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>الافتراضي</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  void onSignOut();
                }}
                className="inline-flex items-center gap-1.5 h-10 px-2.5 text-xs font-medium text-[#71717A] hover:text-[#DC2626] dark:hover:text-[#F87171] cursor-pointer whitespace-nowrap disabled:opacity-50"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>خروج</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={onClose}
                className="h-10 px-4 text-sm font-medium text-[#3F3F46] dark:text-[#D4D4D8] hover:text-[#0E0E10] dark:hover:text-white cursor-pointer whitespace-nowrap disabled:opacity-50"
              >
                إلغاء
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  void handleSave();
                }}
                className="h-10 px-6 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                {saving ? 'جاري الحفظ...' : 'حفظ ونشر التغييرات'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
