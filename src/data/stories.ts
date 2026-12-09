import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'manteau'
  | 'dress'
  | 'blazer'
  | 'scarf'
  | 'bag'
  | 'linen'
  | 'cape'
  | 'craft';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-alvand',
    title: 'مانتوی الوند',
    icon: 'manteau',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'مانتوی مزونی الوند با سوزن‌دوزی سرآستین',
        caption: 'برش ساختاریافته، دکمه‌های مخفی و گلدوزی هم‌رنگ با هویت ایرانی.',
        accentLabel: 'طراحی اختصاصی',
        targetProductId: 'zs-manteau-alvand',
        gradientClass: 'from-[#111113] via-[#1c1c20] to-[#27272a]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب دقیق رنگ و سایز',
        caption: 'بررسی مشخصات پارچه کرپ‌گاباردین و انتخاب سایز در صفحه محصول.',
        accentLabel: 'کلکسیون مونوکروم',
        targetProductId: 'zs-manteau-alvand',
        gradientClass: 'from-[#18181b] via-[#27272a] to-[#3f3f46]',
      },
    ],
  },
  {
    id: 'story-niloufar',
    title: 'پیراهن ابریشم',
    icon: 'dress',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'پیراهن پلیسه نیلوفر در طیف عاجی و نقره‌ای',
        caption: 'آستین‌های پفی ظریف و دامن پلیسه حرارتی مناسب مهمانی‌های خاص.',
        accentLabel: 'کپسول مجلسی',
        targetProductId: 'zs-dress-niloufar',
        gradientClass: 'from-[#141416] via-[#27272a] to-[#3f3f46]',
      },
    ],
  },
  {
    id: 'story-shiraz',
    title: 'کت شیراز',
    icon: 'blazer',
    slides: [
      {
        id: 'st-3-1',
        headline: 'بلیزر پشمی با یقه ژاکارد بته‌جقه',
        caption: 'تلفیق برش کلاسیک بلیزر و نقش‌مایه اصیل ایرانی در بافت یقه.',
        accentLabel: 'استایل رسمی',
        targetProductId: 'zs-blazer-shiraz',
        gradientClass: 'from-[#09090b] via-[#18181b] to-[#27272a]',
      },
    ],
  },
  {
    id: 'story-kashan',
    title: 'روسری کاشان',
    icon: 'scarf',
    badge: 'تولید ایران',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ابریشم توییل با الهام از معماری ایرانی',
        caption: 'لبه‌دوزی ظریف با دست و ترکیب رنگ مونوکروم برای ست‌کردن آسان.',
        accentLabel: 'هنر ایرانی',
        targetProductId: 'zs-scarf-kashan',
        gradientClass: 'from-[#111113] via-[#202024] to-[#333338]',
      },
    ],
  },
  {
    id: 'story-sadaf',
    title: 'کیف چرم صدف',
    icon: 'bag',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کیف دستی چرم طبیعی دوخت کارگاهی',
        caption: 'فرم ذوزنقه‌ای مقاوم همراه با قفل فلزی برس‌خورده نقره‌ای.',
        accentLabel: 'اکسسوری لوکس',
        targetProductId: 'zs-bag-sadaf',
        gradientClass: 'from-[#141416] via-[#1e1e22] to-[#27272a]',
      },
    ],
  },
  {
    id: 'story-bahar',
    title: 'ست کتان بهار',
    icon: 'linen',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست خنک و سبک شومیز و شلوار واید',
        caption: 'پارچه لنین تنفس‌پذیر با تضاد رنگ استخوانی و زغالی.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'zs-set-bahar',
        gradientClass: 'from-[#18181b] via-[#27272a] to-[#3f3f46]',
      },
    ],
  },
  {
    id: 'story-zarin',
    title: 'شنل کشمیر',
    icon: 'cape',
    slides: [
      {
        id: 'st-7-1',
        headline: 'شنل پاییزه زرین در قالب فری‌سایز',
        caption: 'ترکیب کشمیر و پشم نرم با یقه ایستاده و ایستایی زیبا.',
        accentLabel: 'فصل خنک',
        targetProductId: 'zs-cape-zarin',
        gradientClass: 'from-[#09090b] via-[#18181b] to-[#2e2e34]',
      },
    ],
  },
  {
    id: 'story-parvin',
    title: 'شلوار پروین',
    icon: 'craft',
    slides: [
      {
        id: 'st-8-1',
        headline: 'شلوار کمر بلند پیلی‌دار مدل پروین',
        caption: 'پایه ثابت استایل کپسولی با خط اتوی مرتب و پارچه بدون پرز.',
        accentLabel: 'دوخت مزونی',
        targetProductId: 'zs-trousers-parvin',
        gradientClass: 'from-[#111113] via-[#1f1f23] to-[#27272a]',
      },
    ],
  },
];
