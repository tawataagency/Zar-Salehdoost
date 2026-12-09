import type { CategoryId } from './categories';

import heroCollectionImg from '../assets/images/hero_zarsalehdoost_collection_1796808566670.jpg';
import manteauCharcoalImg from '../assets/images/product_manteau_charcoal_1796808566270.jpg';
import maxiDressSilkImg from '../assets/images/product_maxi_dress_silk_1796808568905.jpg';
import velvetBlazerImg from '../assets/images/product_velvet_blazer_1796808567994.jpg';
import silkScarfPersianImg from '../assets/images/product_silk_scarf_persian_1796808568162.jpg';
import leatherToteBagImg from '../assets/images/product_leather_tote_bag_1796808568702.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface CraftHighlightBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-capsule',
    eyebrow: 'کلکسیون اختصاصی برند ایرانی زهرا صالح‌دوست',
    title: 'اصالت طراحی ایرانی، استایل مدرن',
    subtitle: 'مانتوهای برش‌دار مزونی، پیراهن‌های ابریشم‌کرپ و شال‌های هنری با الهام از معماری ایران',
    ctaLabel: 'مشاهده مانتوی الوند',
    targetProductId: 'zs-manteau-alvand',
    image: heroCollectionImg,
    gradientBg: 'from-[#111113] via-[#1c1c20] to-[#27272a]',
  },
  {
    id: 'slide-dresses',
    eyebrow: 'کپسول مجلسی و نیمه‌رسمی',
    title: 'پیراهن‌های ابریشم‌کرپ نیلوفر',
    subtitle: 'پلیسه‌های ظریف و برش‌های متناسب با سلیقه بانوان و دختران جوان خوش‌پوش',
    ctaLabel: 'بررسی پیراهن نیلوفر',
    targetProductId: 'zs-dress-niloufar',
    image: maxiDressSilkImg,
    gradientBg: 'from-[#141416] via-[#27272a] to-[#3f3f46]',
  },
  {
    id: 'slide-scarves',
    eyebrow: 'هنر و هویت ایرانی',
    title: 'ابریشم دست‌دوز با نقوش ایرانی',
    subtitle: 'روسری و شال‌های مونوکروم با تصویرسازی اختصاصی کاشان و لوله‌دوزی ظریف با دست',
    ctaLabel: 'مشاهده شال و روسری',
    targetCategory: 'scarves',
    image: silkScarfPersianImg,
    gradientBg: 'from-[#09090b] via-[#18181b] to-[#27272a]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-manteau',
    tag: 'دوخت مزونی',
    title: 'مانتو و شلوار',
    subtitle: 'برش‌های ساختاریافته روزانه',
    categoryId: 'manteau',
    image: manteauCharcoalImg,
    surfaceGradient: 'from-[#111113] via-[#1c1c20] to-[#27272a]',
  },
  {
    id: 'quad-dresses',
    tag: 'ظرافت و ریزش',
    title: 'پیراهن و ست کتان',
    subtitle: 'مناسب مهمانی و استایل مدرن',
    categoryId: 'dresses',
    image: maxiDressSilkImg,
    surfaceGradient: 'from-[#18181b] via-[#27272a] to-[#3f3f46]',
  },
  {
    id: 'quad-outerwear',
    tag: 'جزئیات ژاکارد',
    title: 'کت بلیزر و شنل',
    subtitle: 'الهام‌گرفته از نقش بته‌جقه',
    categoryId: 'outerwear',
    image: velvetBlazerImg,
    surfaceGradient: 'from-[#09090b] via-[#18181b] to-[#2e2e34]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل استایل',
    title: 'کیف چرم و شال',
    subtitle: 'تولید کارگاهی و چرم طبیعی',
    categoryId: 'accessories',
    image: leatherToteBagImg,
    surfaceGradient: 'from-[#141416] via-[#202024] to-[#333338]',
  },
];

export const PARTNER_BRANDS_ROW_1: CraftHighlightBrand[] = [
  { id: 'c-1', name: 'ZARSALEHDOOST', subtitle: 'طراحی و دوخت پوشاک ایرانی' },
  { id: 'c-2', name: 'کپسول مونوکروم', subtitle: 'هارمونی مشکی، نقره‌ای و عاجی' },
  { id: 'c-3', name: 'ابریشم توییل', subtitle: 'چاپ نقوش معماری کاشان' },
  { id: 'c-4', name: 'برش مزونی', subtitle: 'الگوسازی دقیق و استاندارد' },
  { id: 'c-5', name: 'چرم دست‌دوز', subtitle: 'تولید کارگاه‌های چرم داخلی' },
  { id: 'c-6', name: 'الیاف طبیعی', subtitle: 'کتان، کرپ و ویسکوز تنفس‌پذیر' },
];

export const PARTNER_BRANDS_ROW_2: CraftHighlightBrand[] = [
  { id: 'c-7', name: 'سوزن‌دوزی ظریف', subtitle: 'تلفیق هنر دست و برش مدرن' },
  { id: 'c-8', name: 'ژاکارد بته‌جقه', subtitle: 'بافت اصیل در استایل شهری' },
  { id: 'c-9', name: 'حمایت از تولید ملی', subtitle: 'کسب‌وکار مستقل پوشاک ایران' },
  { id: 'c-10', name: 'دوخت تهران', subtitle: 'کنترل کیفیت مرحله‌به‌مرحله' },
  { id: 'c-11', name: 'طراحی اختصاصی', subtitle: 'تولید محدود و متفاوت' },
  { id: 'c-12', name: 'استایل کپسولی', subtitle: 'ست‌پذیری آسان در کمد لباس' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-manteau',
    title: 'مانتوهای مزونی و کت‌های خاص',
    subtitle: 'طراحی اختصاصی زهرا صالح‌دوست با دوخت تمیز ایرانی',
    categoryId: 'manteau',
    image: manteauCharcoalImg,
  },
  {
    id: 'spot-scarves',
    title: 'شال و روسری ابریشم و کیف چرم',
    subtitle: 'اکسسوری‌های هنری و تکمیل‌کننده استایل بانوان',
    categoryId: 'scarves',
    image: silkScarfPersianImg,
  },
];
