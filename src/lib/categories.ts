export type CategoryKey = 'platforms' | 'grades' | 'calendar' | 'registration';

export interface CategoryMeta {
  key: CategoryKey;
  label: string;
  description: string;
  badgeClass: string;
  accentColor: string;
}

export const CATEGORIES: Record<CategoryKey, CategoryMeta> = {
  platforms: {
    key: 'platforms',
    label: 'شروحات المنصات',
    description: 'أدلة خطوة بخطوة لاستخدام المنصات التربوية الرقمية الرسمية في تونس مثل فضاء الولي وفضاء التلميذ.',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    accentColor: 'teal',
  },
  grades: {
    key: 'grades',
    label: 'النتائج والأعداد',
    description: 'طرق الاطلاع على الأعداد وبطاقات الأعداد الثلاثية ومعدلات التوجيه المدرسي.',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    accentColor: 'sky',
  },
  calendar: {
    key: 'calendar',
    label: 'الروزنامة والعطل',
    description: 'مواعيد العطل المدرسية الرسمية، الامتحانات الوطنية، والعودة المدرسية.',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    accentColor: 'amber',
  },
  registration: {
    key: 'registration',
    label: 'الترسيم والمناظرات',
    description: 'إجراءات الترسيم عن بعد، التحويلات المدرسية، ومناظرات السيزيام والنوفيام والباكالوريا.',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    accentColor: 'indigo',
  },
};

export const CATEGORY_LIST: CategoryMeta[] = [
  CATEGORIES.platforms,
  CATEGORIES.grades,
  CATEGORIES.calendar,
  CATEGORIES.registration,
];

export function formatArabicDate(date: Date): string {
  return new Intl.DateTimeFormat('ar-TN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
