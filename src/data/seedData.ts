import { Course, Lesson, PricingPlan, AiPromptRecord, Project } from '../types';

export const LEVEL_MAP: Record<string, string> = {
  beginner: 'مقدماتی',
  intermediate: 'متوسط',
  advanced: 'پیشرفته'
};

export const STATUS_MAP: Record<string, string> = {
  pending: 'در حال بررسی',
  approved: 'تایید شده',
  rejected: 'رد شده'
};

export const SEED_PROJECTS: Project[] = [
  {
    id: 'p1',
    studentName: 'سارا رضایی',
    courseTitle: 'مبانی طراحی کاراکتر دو‌بعدی با ایلاستریتور',
    imageUrl: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    status: 'approved',
    feedback: 'طراحی خطوط بسیار تمیز و تناسبات عالی رعایت شده است.',
    submittedAt: '۱ق پیش'
  },
  {
    id: 'p2',
    studentName: 'علی محمدی',
    courseTitle: 'تولید کاراکتر بازی با هوش مصنوعی و Midjourney',
    imageUrl: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    status: 'pending',
    feedback: 'در حال بررسی توسط استاد...',
    submittedAt: '۳ ساعت پیش'
  }
];

export const SEED_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'مبانی طراحی کاراکتر دو‌بعدی با ایلاستریتور',
    description: 'یادگیری خطوط تمیز، وکتورآرت، لایه‌بندی و تناسبات طلایی برای خلق کاراکترهای جذاب بازی‌های ویدیویی.',
    category: 'illustration',
    level: 'beginner',
    price: 1200000,
    coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    lessonsCount: 12,
    instructor: 'سارا رضایی',
    rating: 4.9,
    studentsCount: 342,
  },
  {
    id: 'c2',
    title: 'تولید کاراکتر بازی با هوش مصنوعی و Midjourney',
    description: 'تکنیک‌های پیشرفته نگارش پرامپت، ساخت استایل‌شیت و بازطراحی وکتوری کاراکترهای هوش مصنوعی.',
    category: 'ai',
    level: 'intermediate',
    price: 1800000,
    coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    lessonsCount: 16,
    instructor: 'آریا کاظمی',
    rating: 4.8,
    studentsCount: 512,
  },
  {
    id: 'c3',
    title: 'انیمیت و ریگ‌بندی دو‌بعدی کاراکتر برای بازی‌های موبایل',
    description: 'آموزش ساخت استخوان‌بندی (Rigging)، راه رفتن، دویدن و اکشن‌های رزمی در محیط ایلاستریتور و یونیتی.',
    category: 'animation',
    level: 'advanced',
    price: 2400000,
    coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    lessonsCount: 20,
    instructor: 'نیما تهرانی',
    rating: 5.0,
    studentsCount: 289,
  },
  {
    id: 'c4',
    title: 'طراحی مفهومی (Concept Art) کاراکتر فانتزی',
    description: 'از ایده اولیه در اسکچ‌بوک تا رنگ‌آمیزی دیجیتال، نورپردازی و فضاسازی شخصیت‌های حماسی.',
    category: 'game',
    level: 'intermediate',
    price: 1500000,
    coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    lessonsCount: 14,
    instructor: 'سارا رضایی',
    rating: 4.7,
    studentsCount: 415,
  },
  {
    id: 'c5',
    title: 'پاورایلاستریتور: اتوماسیون و ابزارهای هوش مصنوعی',
    description: 'افزایش سرعت طراحی کاراکتر تا ۳۰۰٪ با ابزارهای هوش مصنوعی مولد و پلاگین‌های ایلاستریتور.',
    category: 'ai',
    level: 'advanced',
    price: 2100000,
    coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    lessonsCount: 10,
    instructor: 'آریا کاظمی',
    rating: 4.9,
    studentsCount: 198,
  },
  {
    id: 'c6',
    title: 'کاراکترسازی استایلیزه برای بازی‌های استراتژیک',
    description: 'اصول استایل‌دهی، اغراق در فرم، و طراحی تنوع چهره برای کاراکترهای فانتزی و کارتونی.',
    category: 'game',
    level: 'beginner',
    price: 1350000,
    coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    lessonsCount: 12,
    instructor: 'نیما تهرانی',
    rating: 4.8,
    studentsCount: 370,
  }
];

export const SEED_LESSONS: Lesson[] = [
  {
    id: 'l1',
    courseId: 'c1',
    title: 'آشنایی با پنل‌های کلیدی ایلاستریتور برای کاراکترسازی',
    duration: '۱۸ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    content: 'در این درس با محیط کاری ایلاستریتور، ابزار Pen، پنل Pathfinder و تنظیمات مناسب برای طراحی وکتور کاراکتر آشنا می‌شوید.',
    order: 1
  },
  {
    id: 'l2',
    courseId: 'c1',
    title: 'اسکچ اولیه و خطوط راهنمای تناسبات کاراکتر',
    duration: '۲۵ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    content: 'چگونه دایره‌ها و خطوط بیس رو پیاده کنیم تا تناسب سر و بدن کاراکتر کارتونی ما دقیق و جذاب از آب در بیاد.',
    order: 2
  },
  {
    id: 'l3',
    courseId: 'c1',
    title: 'طراحی اجزای صورت (چشم، لب، ابرو و حالت‌ها)',
    duration: '۳۲ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    content: 'آموزش ساخت اسمارت آبجکت‌ها و لایه‌بندی اجزای صورت برای انیمیت راحت‌تر در مراحل بعدی.',
    order: 3
  },
  {
    id: 'l4',
    courseId: 'c2',
    title: 'فرمولاسیون پرامپت‌های جادویی در هوش مصنوعی',
    duration: '۲۲ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    content: 'کلمات کلیدی حیاتی برای ساخت کاراکتر با استایل‌های مختلف بازی‌های ویدیویی (Chibi, Cyberpunk, 2D Platformer).',
    order: 1
  },
  {
    id: 'l5',
    courseId: 'c2',
    title: 'تبدیل خروجی هوش مصنوعی به وکتور تمیز در ایلاستریتور',
    duration: '۴۰ دقیقه',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    content: 'روش Image Trace حرفه‌ای و پاکسازی نودهای اضافی برای آماده‌سازی فایل جهت ریگ‌بندی.',
    order: 2
  }
];

export const initialCourses = SEED_COURSES;
export const initialLessons = SEED_LESSONS;
export const initialProjects = SEED_PROJECTS;
export const getCourseLessons = (courseId: string) => SEED_LESSONS.filter(l => l.courseId === courseId || l.courseId === 'c1');
export const seedInitialData = () => {
  // no-op seed marker
};

export const SEED_PLANS: PricingPlan[] = [
  {
    id: 'bronze',
    name: 'پکیج برنزی (ورودی)',
    price: 1000000,
    period: 'دسترسی ۳ ماهه',
    features: [
      'دسترسی به ۳ دوره مقدماتی',
      'دستیار هوش مصنوعی محدود (۵۰ پرامپت در روز)',
      'ارسال پروژه و بازخورد هوش مصنوعی',
      'گواهی پایان دوره رسمی'
    ],
    popular: false,
    badge: 'شروع مسیر'
  },
  {
    id: 'silver',
    name: 'پکیج نقره‌ای (حرفه‌ای)',
    price: 2000000,
    period: 'دسترسی ۶ ماهه',
    features: [
      'دسترسی کامل به تمامی دوره‌ها (۶ دوره)',
      'دستیار هوش مصنوعی نامحدود',
      'بررسی اختصاصی پروژه توسط اساتید',
      'فایل‌های لایه‌باز آماده (Vector Assets)',
      'عضویت در کانال اختصاصی مربیان'
    ],
    popular: true,
    badge: 'پیشنهاد طلایی'
  },
  {
    id: 'gold',
    name: 'پکیج طلایی (استودیویی VIP)',
    price: 2500000,
    period: 'دسترسی ۱ ساله + پشتیبانی VIP',
    features: [
      'دسترسی مادام‌العمر به کل پکیج‌ها و آپدیت‌ها',
      'جلسه مشاوره اختصاصی ماهانه با اساتید',
      'تضمین معرفی به استودیوهای بازی‌سازی همکار',
      'اولویت فوق‌العاده در بررسی پروژه‌ها',
      'پکیج جامع منابع گرافیکی انیمیشن'
    ],
    popular: false,
    badge: 'مخصوص بازار کار'
  }
];

export const SEED_AI_PROMPTS: AiPromptRecord[] = [
  {
    id: 'a1',
    prompt: 'طراحی کاراکتر شوالیه سایبرپانک با کلاه‌خود نئونی برای بازی اکشن دو‌بعدی',
    category: 'ایده‌پردازی بازی',
    response: 'پیشنهاد هوش مصنوعی: استفاده از پالت رنگی تیره (آبی تیره و بنفش) با خطوط نورانی فیروزه‌ای. جزییات کلیدی: شمشیر لیزری، زره مدولار با تکسچر متالیک، و استایل کارتونی نیمه‌واقع‌گرایانه (Semi-Realistic 2D). پرامپت پیشنهادی Midjourney: "Cyberpunk knight character, neon helmet, glowing blue energy sword, side-scroller game sprite sheet, vector art style, clean outlines --v 6.0"',
    createdAt: '۱۴۰۳/۰۸/۱۸'
  },
  {
    id: 'a2',
    prompt: 'ایجاد کاراکتر دختر جادوگر فانتزی بامزه با کلاه بزرگ برای انیمیشن موبایل',
    category: 'انیمیشن و بازی موبایل',
    response: 'پیشنهاد هوش مصنوعی: استایل چیبی (Chibi) با سر بزرگ و چشمان درشت عسلی. رنگ‌های گرم (سرخابی و زرد کهربایی). طراحی جادوی معلق در دستان کاراکتر. پرامپت پیشنهادی: "Cute chibi witch girl character, giant magical hat, holding glowing potion bottle, 2D mobile game asset, clean vector lines, flat design, vibrant colors --v 6.0"',
    createdAt: '۱۴۰۳/۰۸/۱۷'
  }
];

export const SEED_PROJECTS: Project[] = [
  {
    id: 'p1',
    studentName: 'علی رضوی',
    courseTitle: 'مبانی طراحی کاراکتر دو‌بعدی با ایلاستریتور',
    imageUrl: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    status: 'approved',
    feedback: 'خطوط بسیار تمیز و تناسبات عالی است. آفرین!',
    submittedAt: '۱۴۰۳/۰۸/۱۵'
  },
  {
    id: 'p2',
    studentName: 'مینا کریمی',
    courseTitle: 'تولید کاراکتر بازی با هوش مصنوعی و Midjourney',
    imageUrl: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    status: 'pending',
    feedback: 'در حال بررسی توسط استاد...',
    submittedAt: '۱۴۰۳/۰۸/۱۹'
  }
];
