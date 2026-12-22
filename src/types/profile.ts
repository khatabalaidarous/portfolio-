export type SkillCategory =
  | 'التصميم وتطوير الويب'
  | 'الأطر والتقنيات'
  | 'لغات البرمجة'
  | 'قواعد البيانات';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: 1 | 2 | 3 | 4 | 5;
  levelLabel: 'أساسي' | 'متوسط' | 'جيد جداً' | 'متقدم' | 'خبير';
  years: number;
  summary: string;
}

export type ProjectCategory = 'الويب والمنصات' | 'تطبيقات الجوال' | 'الهوية وتجربة المستخدم';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  role: string;
  client: string;
  summary: string;
  details: string;
  outcome: string;
  tools: string[];
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
  linkUrl?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  roleTitle: string;
  kicker: string;
  headline: string;
  leadBio: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  portraitUrl: string;
  workspaceUrl: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  principles: { title: string; description: string }[];
  stats: StatItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  socials: SocialLink[];
}
