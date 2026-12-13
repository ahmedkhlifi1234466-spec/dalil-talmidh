export type MilestoneCategory = 'holiday' | 'grades' | 'councils' | 'exams';

export interface CalendarMilestone {
  id: string;
  title: string;
  description: string;
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD (for multi-day holidays/exams)
  trimester?: 1 | 2 | 3;
  category: MilestoneCategory;
  isTentative?: boolean;
}

export const MILESTONE_CATEGORY_META: Record<
  MilestoneCategory,
  { label: string; badgeClass: string; dotClass: string }
> = {
  holiday: {
    label: 'عطلة مدرسية',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    dotClass: 'bg-teal',
  },
  grades: {
    label: 'تنزيل الأعداد',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    dotClass: 'bg-amber-500',
  },
  councils: {
    label: 'مجالس الأقسام',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    dotClass: 'bg-indigo-600',
  },
  exams: {
    label: 'امتحانات وطنية',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
    dotClass: 'bg-rose-600',
  },
};

export const CALENDAR_2026_2027: CalendarMilestone[] = [
  {
    id: 'school-start-2026',
    title: 'العودة المدرسية 2026-2027',
    description: 'انطلاق الدروس في كافة المدارس الابتدائية والإعدادية والمعاهد الثانوية.',
    startDate: '2026-09-15',
    trimester: 1,
    category: 'councils',
  },
  {
    id: 'evacuation-day-2026',
    title: 'عيد الجلاء',
    description: 'عطلة رسمية وطنية بمناسبة ذكرى الجلاء.',
    startDate: '2026-10-15',
    trimester: 1,
    category: 'holiday',
  },
  {
    id: 'midterm-t1-2026',
    title: 'عطلة نصف الثلاثي الأول',
    description: 'عطلة الخريف لتلاميذ الابتدائي والإعدادي والثانوي (أسبوع واحد).',
    startDate: '2026-10-26',
    endDate: '2026-11-01',
    trimester: 1,
    category: 'holiday',
  },
  {
    id: 'revolution-day-2026',
    title: 'عيد الثورة والشباب',
    description: 'عطلة رسمية بمناسبة ذكرى 17 ديسمبر.',
    startDate: '2026-12-17',
    trimester: 1,
    category: 'holiday',
  },
  {
    id: 'winter-holiday-2026',
    title: 'عطلة الشتاء ورأس السنة الميلادية',
    description: 'نهاية الثلاثي الأول وبداية عطلة الشتاء لمدة أسبوعين.',
    startDate: '2026-12-21',
    endDate: '2027-01-03',
    trimester: 1,
    category: 'holiday',
  },
  {
    id: 't1-grades-deadline-2027',
    title: 'آخر أجل لتنزيل أعداد الثلاثي الأول',
    description: 'الموعد الأقصى لإدخال أعداد المراقبة والتأليف للثلاثي الأول عبر منصة Edunet.',
    startDate: '2027-01-02',
    trimester: 1,
    category: 'grades',
  },
  {
    id: 't1-councils-2027',
    title: 'مجالس أقسام الثلاثي الأول',
    description: 'انعقاد مجالس الأقسام وإصدار بطاقات الأعداد للثلاثي الأول في فضاء الولي.',
    startDate: '2027-01-04',
    endDate: '2027-01-09',
    trimester: 1,
    category: 'councils',
  },
  {
    id: 'midterm-t2-2027',
    title: 'عطلة نصف الثلاثي الثاني',
    description: 'عطلة نصف الثلاثي الثاني (أسبوع واحد).',
    startDate: '2027-02-01',
    endDate: '2027-02-07',
    trimester: 2,
    category: 'holiday',
  },
  {
    id: 'eid-al-fitr-2027',
    title: 'عطلة عيد الفطر المبارك',
    description: 'عطلة عيد الفطر (تُضبط التواريخ النهائية حسب الرؤية الشرعية وبلاغ وزارة التربية).',
    startDate: '2027-03-09',
    endDate: '2027-03-11',
    trimester: 2,
    category: 'holiday',
    isTentative: true,
  },
  {
    id: 'spring-holiday-2027',
    title: 'عطلة الربيع وعيد الاستقلال',
    description: 'عطلة الربيع المدرسية الممتدة على أسبوعين تزامناً مع عيد الاستقلال.',
    startDate: '2027-03-15',
    endDate: '2027-03-28',
    trimester: 2,
    category: 'holiday',
  },
  {
    id: 't2-grades-deadline-2027',
    title: 'آخر أجل لتنزيل أعداد الثلاثي الثاني',
    description: 'الموعد الأقصى لإدخال أعداد الثلاثي الثاني من قبل الأساتذة والمعلمين.',
    startDate: '2027-04-03',
    trimester: 2,
    category: 'grades',
  },
  {
    id: 't2-councils-2027',
    title: 'مجالس أقسام الثلاثي الثاني',
    description: 'انعقاد مجالس الأقسام للثلاثي الثاني وتوزيع بطاقات الأعداد.',
    startDate: '2027-04-05',
    endDate: '2027-04-10',
    trimester: 2,
    category: 'councils',
  },
  {
    id: 'martyrs-day-2027',
    title: 'عيد الشهداء',
    description: 'عطلة رسمية بمناسبة ذكرى عيد الشهداء 9 أفريل.',
    startDate: '2027-04-09',
    trimester: 3,
    category: 'holiday',
  },
  {
    id: 'labour-day-2027',
    title: 'عيد الشغل',
    description: 'عطلة رسمية بمناسبة عيد الشغل 1 ماي.',
    startDate: '2027-05-01',
    trimester: 3,
    category: 'holiday',
  },
  {
    id: 'eid-al-adha-2027',
    title: 'عطلة عيد الأضحى المبارك',
    description: 'عطلة عيد الأضحى المبارك (تُؤكد التواريخ حسب الرؤية الشرعية).',
    startDate: '2027-05-16',
    endDate: '2027-05-18',
    trimester: 3,
    category: 'holiday',
    isTentative: true,
  },
  {
    id: 't3-grades-deadline-2027',
    title: 'آخر أجل لتنزيل أعداد الثلاثي الثالث',
    description: 'إغلاق منظومة الأعداد استعداداً لمجالس الأقسام النهائية وتوجيه التلاميذ.',
    startDate: '2027-05-29',
    trimester: 3,
    category: 'grades',
  },
  {
    id: 'bac-main-2027',
    title: 'الدورة الرئيسية لامتحان الباكالوريا',
    description: 'الاختبارات الكتابية للدورة الرئيسية لامتحان الباكالوريا 2027.',
    startDate: '2027-06-09',
    endDate: '2027-06-16',
    trimester: 3,
    category: 'exams',
    isTentative: true,
  },
  {
    id: 'novieme-2027',
    title: 'امتحان شهادة ختم التعليم الأساسي (النوفيام)',
    description: 'اختبارات شهادة ختم التعليم الأساسي العام والتقني.',
    startDate: '2027-06-21',
    endDate: '2027-06-23',
    trimester: 3,
    category: 'exams',
    isTentative: true,
  },
  {
    id: 'sixieme-2027',
    title: 'مناظرة الدخول إلى المدارس الإعدادية النموذجية (السيزيام)',
    description: 'اختبارات مناظرة السادسة أساسي للالتحاق بالإعداديات النموذجية.',
    startDate: '2027-06-24',
    endDate: '2027-06-26',
    trimester: 3,
    category: 'exams',
    isTentative: true,
  },
  {
    id: 'summer-holiday-2027',
    title: 'نهاية السنة الدراسية وبداية العطلة الصيفية',
    description: 'اختتام السنة الدراسية 2026-2027 بعد مجالس الأقسام النهائية.',
    startDate: '2027-06-30',
    trimester: 3,
    category: 'holiday',
  },
];
