import type { CategoryId } from './categories';

import heroCollectionImg from '../assets/images/hero_zarsalehdoost_collection_1796808566670.jpg';
import manteauCharcoalImg from '../assets/images/product_manteau_charcoal_1796808566270.jpg';
import maxiDressSilkImg from '../assets/images/product_maxi_dress_silk_1796808568905.jpg';
import velvetBlazerImg from '../assets/images/product_velvet_blazer_1796808567994.jpg';
import silkScarfPersianImg from '../assets/images/product_silk_scarf_persian_1796808568162.jpg';
import leatherToteBagImg from '../assets/images/product_leather_tote_bag_1796808568702.jpg';
import linenSetSvg from '../assets/images/product_linen_set.svg';
import pleatedTrousersSvg from '../assets/images/product_pleated_trousers.svg';
import cashmereCapeSvg from '../assets/images/product_cashmere_cape.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'zs-manteau-alvand',
    title: 'مانتوی مزونی زهرا صالح‌دوست مدل الوند با سوزن‌دوزی سرآستین',
    englishModel: 'ZARSALEHDOOST Alvand Coat',
    brandName: 'زهرا صالح‌دوست',
    categoryId: 'manteau',
    categoryLabel: 'مانتو و شلوار',
    image: manteauCharcoalImg,
    gallery: [manteauCharcoalImg, heroCollectionImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'مانتوی ساختاریافته با برش اختصاصی مزونی، یقه انگلیسی تمیز و سوزن‌دوزی هم‌رنگ روی سرآستین (اطلاعات نمونه).',
    fullDescription:
      'مدل الوند نماد طراحی معاصر ایرانی در کلکسیون زهرا صالح‌دوست است. این مانتو با پارچه کرپ‌گاباردین ایست‌دار، برش کمر متناسب و گلدوزی ظریف هم‌رنگ روی مچ، استایلی رسمی و مدرن برای موقعیت‌های روزمره و کاری می‌سازد. مشخصات، قیمت و موجودی درج‌شده در این صفحه صرفاً برای پیش‌نمایش فروشگاه تنظیم شده‌اند.',
    variants: [
      {
        id: 'alvand-charcoal-38',
        label: 'زغالی مونوکروم · سایز ۳۸ (M)',
        colorName: 'زغالی مونوکروم',
        colorHex: '#18181b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 5850000,
        originalPrice: 6450000,
        stock: 7,
        image: manteauCharcoalImg,
      },
      {
        id: 'alvand-charcoal-40',
        label: 'زغالی مونوکروم · سایز ۴۰ (L)',
        colorName: 'زغالی مونوکروم',
        colorHex: '#18181b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 5850000,
        originalPrice: 6450000,
        stock: 4,
        image: manteauCharcoalImg,
      },
      {
        id: 'alvand-slate-42',
        label: 'دودی تیره · سایز ۴۲ (XL)',
        colorName: 'دودی تیره',
        colorHex: '#3f3f46',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۲ (XL)',
        price: 5950000,
        stock: 0,
        image: manteauCharcoalImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ گاباردین الیاف طبیعی با آستر ویسکوز تنفس‌پذیر' },
      { label: 'فرم و برش', value: 'کمر متناسب (Tailored) با یقه کلاسیک و دکمه مخفی' },
      { label: 'جزئیات هنری', value: 'گلدوزی تونال با نقوش هندسی ایرانی روی سرآستین' },
      { label: 'قد لباس (نمونه)', value: '۱۱۵ سانتی‌متر' },
      { label: 'هویت تولید', value: 'طراحی و دوخت در کارگاه ایرانی زهرا صالح‌دوست' },
    ],
    faqs: [
      {
        question: 'نحوه شست‌وشو و نگهداری مانتوهای کرپ‌گاباردین چیست؟',
        answer: 'برای حفظ فرم یقه و ظرافت سوزن‌دوزی سرآستین، خشکشویی یا شست‌وشوی ملایم با آب سرد و اتوکشی بخار از پشت توصیه می‌شود.',
      },
      {
        question: 'آیا جدول سایز و موجودی این محصول قطعی است؟',
        answer: 'خیر، تمامی سایزها، موجودی انبار و قیمت‌ها در این نسخه پیش‌نمایش به‌صورت نمونه نمایش داده می‌شوند.',
      },
    ],
  },
  {
    id: 'zs-dress-niloufar',
    title: 'پیراهن بلند ابریشم‌کرپ مدل نیلوفر با دامن پلیسه',
    englishModel: 'ZARSALEHDOOST Niloufar Gown',
    brandName: 'زهرا صالح‌دوست',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و ست',
    image: maxiDressSilkImg,
    gallery: [maxiDressSilkImg, heroCollectionImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کلکسیون ویژه',
    bestSellerRank: 2,
    shortDescription:
      'پیراهن مجلسی با آستین پفی ظریف، کمربند باریک و دامن پلیسه دو‌رنگ عاجی و نقره‌ای (اطلاعات نمونه).',
    fullDescription:
      'پیراهن نیلوفر ترکیبی از لطافت کرپ ابریشم و ریتم منظم پلیسه‌های ظریف است. سرآستین‌های دکمه‌دار نقره‌ای‌رنگ و کمربند ظریف کمر، تناسب اندام را بدون محدودیت حرکت برجسته می‌کنند.',
    variants: [
      {
        id: 'niloufar-ivory-36',
        label: 'عاجی و نقره‌ای · سایز ۳۶ (S)',
        colorName: 'عاجی و نقره‌ای',
        colorHex: '#e7e5e4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 7400000,
        originalPrice: 8200000,
        stock: 5,
        image: maxiDressSilkImg,
      },
      {
        id: 'niloufar-ivory-38',
        label: 'عاجی و نقره‌ای · سایز ۳۸ (M)',
        colorName: 'عاجی و نقره‌ای',
        colorHex: '#e7e5e4',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 7400000,
        originalPrice: 8200000,
        stock: 6,
        image: maxiDressSilkImg,
      },
      {
        id: 'niloufar-dove-40',
        label: 'طوسی مه‌آلود · سایز ۴۰ (L)',
        colorName: 'طوسی مه‌آلود',
        colorHex: '#a1a1aa',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 7600000,
        stock: 3,
        image: maxiDressSilkImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ ابریشم لطیف با ریزش نرم' },
      { label: 'طراحی دامن', value: 'پلیسه حرارتی ریز با گرادیان عاجی به طوسی' },
      { label: 'نوع آستین', value: 'آستین پفی با مچ دکمه‌دار بلند' },
      { label: 'قد پیراهن (نمونه)', value: '۱۴۲ سانتی‌متر' },
      { label: 'اقلام همراه', value: 'کمربند باریک هم‌جنس با سگک مینیمال' },
    ],
    faqs: [
      {
        question: 'آیا پلیسه‌های دامن در شست‌وشو باز می‌شوند؟',
        answer: 'پلیسه‌های حرارتی در صورت خشکشویی تخصصی و آویزان‌کردن روی چوب‌لباسی فرم خود را حفظ می‌کنند.',
      },
    ],
  },
  {
    id: 'zs-blazer-shiraz',
    title: 'کت بلیزر زنانه مدل شیراز با یقه ژاکارد بته‌جقه',
    englishModel: 'ZARSALEHDOOST Shiraz Blazer',
    brandName: 'زهرا صالح‌دوست',
    categoryId: 'outerwear',
    categoryLabel: 'کت و شنل',
    image: velvetBlazerImg,
    gallery: [velvetBlazerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کت تک پشمی مشکی با خرج‌کار ژاکارد طرح بته‌جقه روی یقه و دکمه‌های مات هم‌رنگ (اطلاعات نمونه).',
    fullDescription:
      'کت شیراز پیوند ظریفی میان برش کلاسیک بلیزر و نقش‌مایه اصیل بته‌جقه ایرانی است. بافت ژاکارد هم‌رنگ روی یقه در نور به‌آرامی دیده می‌شود و استایلی متفاوت و باوقار ایجاد می‌کند.',
    variants: [
      {
        id: 'shiraz-onyx-38',
        label: 'مشکی ابسیدین · سایز ۳۸ (M)',
        colorName: 'مشکی ابسیدین',
        colorHex: '#111113',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 6250000,
        originalPrice: 6900000,
        stock: 8,
        image: velvetBlazerImg,
      },
      {
        id: 'shiraz-onyx-40',
        label: 'مشکی ابسیدین · سایز ۴۰ (L)',
        colorName: 'مشکی ابسیدین',
        colorHex: '#111113',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 6250000,
        stock: 5,
        image: velvetBlazerImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'فوتر و پشم سبک شانه‌ای با آستر ابریشم مصنوعی' },
      { label: 'جزئیات یقه', value: 'پارچه ژاکارد ایرانی با طرح بته‌جقه مونوکروم' },
      { label: 'بسته‌شدن', value: 'چهار دکمه مات روکش پارچه' },
      { label: 'مناسب فصل', value: 'چهارفصل و پاییز' },
    ],
    faqs: [
      {
        question: 'این کت با چه شلوار یا پیراهنی بهتر ست می‌شود؟',
        answer: 'در طراحی مونوکروم، کت شیراز به‌خوبی با شلوار پیلی‌دار پروین یا پیراهن ابریشم نیلوفر هماهنگ می‌شود.',
      },
    ],
  },
  {
    id: 'zs-scarf-kashan',
    title: 'روسری ابریشم توییل دست‌دوز مدل معماری کاشان',
    englishModel: 'ZARSALEHDOOST Kashan Silk Square',
    brandName: 'زهرا صالح‌دوست',
    categoryId: 'scarves',
    categoryLabel: 'شال و روسری',
    image: silkScarfPersianImg,
    gallery: [silkScarfPersianImg, heroCollectionImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'تولید ایران',
    bestSellerRank: 4,
    shortDescription:
      'روسری ابریشم توییل با الهام از گره‌چینی و کاشی‌کاری ایرانی در پالت مونوکروم و لبه‌دوزی دست‌دوز (اطلاعات نمونه).',
    fullDescription:
      'طرح اختصاصی معماری کاشان با الهام از قوس‌ها و نقوش اسلیمی بناهای تاریخی ایران و در ترکیب رنگ مشکی، نقره‌ای و عاجی چاپ شده است تا با تمامی استایل‌های مونوکروم هماهنگ شود.',
    variants: [
      {
        id: 'kashan-mono-110',
        label: 'مونوکروم نقره‌ای · ابعاد ۱۱۰×۱۱۰',
        colorName: 'مونوکروم نقره‌ای',
        colorHex: '#71717a',
        optionGroupLabel: 'ابعاد روسری',
        optionValue: '۱۱۰ × ۱۱۰ سانتی‌متر',
        price: 2450000,
        originalPrice: 2800000,
        stock: 15,
        image: silkScarfPersianImg,
      },
      {
        id: 'kashan-ivory-140',
        label: 'عاجی و زغالی · ابعاد ۱۴۰×۱۴۰',
        colorName: 'عاجی و زغالی',
        colorHex: '#d4d4d8',
        optionGroupLabel: 'ابعاد روسری',
        optionValue: '۱۴۰ × ۱۴۰ سانتی‌متر',
        price: 2950000,
        stock: 9,
        image: silkScarfPersianImg,
      },
    ],
    specs: [
      { label: 'جنس الیاف (نمونه)', value: '۱۰۰٪ ابریشم توییل بدون لغزش روی سر' },
      { label: 'دوردوزی', value: 'لوله‌دوزی ظریف با دست (Hand-rolled)' },
      { label: 'مبدأ طرح', value: 'تصویرسازی اختصاصی با الهام از معماری ایرانی' },
      { label: 'بسته‌بندی', value: 'جعبه هدیه اختصاصی زهرا صالح‌دوست' },
    ],
    faqs: [
      {
        question: 'آیا پارچه ابریشم توییل روی سر لیز می‌خورد؟',
        answer: 'بافت مورب توییل نسبت به ساتن صاف اصطکاک متعادل‌تری دارد و ایستایی بهتری روی سر ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'zs-bag-sadaf',
    title: 'کیف دستی چرم طبیعی مدل صدف با قفل برس‌خورده',
    englishModel: 'ZARSALEHDOOST Sadaf Leather Tote',
    brandName: 'زهرا صالح‌دوست',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: leatherToteBagImg,
    gallery: [leatherToteBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کیف دستی ساختاریافته از چرم طبیعی دانه‌ریز با دوخت ظریف و یراق‌آلات استیل نقره‌ای (اطلاعات نمونه).',
    fullDescription:
      'کیف صدف با فرم معماری ذوزنقه‌ای و دسته‌های ارگونومیک برای استفاده روزمره و جلسات رسمی طراحی شده است و فضای داخلی تفکیک‌شده برای وسایل ضروری بانوان دارد.',
    variants: [
      {
        id: 'sadaf-black-md',
        label: 'مشکی کلاسیک · سایز متوسط',
        colorName: 'مشکی کلاسیک',
        colorHex: '#18181b',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۲۹ × ۲۲ × ۱۲ سانتی‌متر',
        price: 6800000,
        originalPrice: 7500000,
        stock: 6,
        image: leatherToteBagImg,
      },
      {
        id: 'sadaf-graphite-lg',
        label: 'گرافیتی تیره · سایز بزرگ',
        colorName: 'گرافیتی تیره',
        colorHex: '#3f3f46',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۳۴ × ۲۶ × ۱۴ سانتی‌متر',
        price: 7550000,
        stock: 4,
        image: leatherToteBagImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم طبیعی گاوی دباغی‌شده در کارگاه‌های داخلی' },
      { label: 'یراق و قفل', value: 'فلز ضدزنگ با پرداخت نقره‌ای برس‌خورده' },
      { label: 'محفظه داخلی', value: 'دو جیب مجزا و جیب زیپ‌دار با آستر جیر' },
      { label: 'بند دوشی', value: 'بند چرمی بلند جداشونده و قابل تنظیم' },
    ],
    faqs: [
      {
        question: 'چگونه از چرم طبیعی کیف مراقبت کنیم؟',
        answer: 'کیف را دور از رطوبت مستقیم در کاور پارچه‌ای نگه دارید و هر چند ماه یک‌بار از واکس بی‌رنگ مخصوص چرم استفاده کنید.',
      },
    ],
  },
  {
    id: 'zs-set-bahar',
    title: 'ست دو تکه کتان ایرانی مدل بهار (شومیز و شلوار واید)',
    englishModel: 'ZARSALEHDOOST Bahar Linen Set',
    brandName: 'زهرا صالح‌دوست',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و ست',
    image: linenSetSvg,
    gallery: [linenSetSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ست شومیز آستین‌سه‌ربع استخوانی و شلوار راسته گشاد زغالی از الیاف کتان خنک (اطلاعات نمونه).',
    fullDescription:
      'ست بهار با تضاد رنگ عاجی و زغالی، انتخابی سبک و تنفس‌پذیر برای روزهای گرم و استایل کژوال شیک است. شومیز و شلوار به‌صورت هماهنگ و قابل ترکیب با سایر لباس‌ها طراحی شده‌اند.',
    variants: [
      {
        id: 'bahar-bone-38',
        label: 'استخوانی / زغالی · سایز ۳۸',
        colorName: 'استخوانی و زغالی',
        colorHex: '#e4e4e7',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 4350000,
        originalPrice: 4850000,
        stock: 10,
        image: linenSetSvg,
      },
      {
        id: 'bahar-ash-40',
        label: 'طوسی روشن / مشکی · سایز ۴۰',
        colorName: 'طوسی و مشکی',
        colorHex: '#a1a1aa',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 4350000,
        stock: 7,
        image: linenSetSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان لنین شسته‌شده (آب‌رفت‌گرفته)' },
      { label: 'اقلام ست', value: 'شومیز دکمه‌دار + شلوار کمرکش واید' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشو با آب ۳۰ درجه و دور ملایم' },
    ],
    faqs: [
      {
        question: 'آیا پارچه کتان بعد از شست‌وشو آب می‌رود؟',
        answer: 'در فرآیند تولید نمونه، پارچه پیش‌شست‌وشو شده تا تغییر سایز پس از شست‌وشوی ملایم به حداقل برسد.',
      },
    ],
  },
  {
    id: 'zs-trousers-parvin',
    title: 'شلوار پارچه‌ای پیلی‌دار کمر بلند مدل پروین',
    englishModel: 'ZARSALEHDOOST Parvin Trousers',
    brandName: 'زهرا صالح‌دوست',
    categoryId: 'manteau',
    categoryLabel: 'مانتو و شلوار',
    image: pleatedTrousersSvg,
    gallery: [pleatedTrousersSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'شلوار کمر بلند با دو پیلی جلو، خط اتوی تمیز و جیب‌های مورب کاربردی (اطلاعات نمونه).',
    fullDescription:
      'شلوار پروین پایه اصلی کمد لباس کپسولی بانوان است که در ترکیب با مانتوی الوند یا کت شیراز ایستایی بسیار منظم و کشیده‌ای به استایل می‌دهد.',
    variants: [
      {
        id: 'parvin-black-38',
        label: 'مشکی ذغالی · سایز ۳۸',
        colorName: 'مشکی ذغالی',
        colorHex: '#18181b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 2750000,
        stock: 11,
        image: pleatedTrousersSvg,
      },
      {
        id: 'parvin-black-40',
        label: 'مشکی ذغالی · سایز ۴۰',
        colorName: 'مشکی ذغالی',
        colorHex: '#18181b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 2750000,
        stock: 8,
        image: pleatedTrousersSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ مازراتی درجه‌یک بدون پرزدهی' },
      { label: 'قد شلوار', value: '۱۰۵ سانتی‌متر' },
      { label: 'فرم پاچه', value: 'راسته کمی گشاد با پیلی از کمر' },
    ],
    faqs: [],
  },
  {
    id: 'zs-cape-zarin',
    title: 'شنل پاییزه کشمیر یقه ایستاده مدل زرین (فری‌سایز)',
    englishModel: 'ZARSALEHDOOST Zarin Cape',
    brandName: 'زهرا صالح‌دوست',
    categoryId: 'outerwear',
    categoryLabel: 'کت و شنل',
    image: cashmereCapeSvg,
    gallery: [cashmereCapeSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'شنل آزاد و گرم با یقه ایستاده، چاک دست کاربردی و دکمه‌های صدفی مونوکروم (اطلاعات نمونه).',
    fullDescription:
      'شنل زرین با برش آزاد و الگوی فری‌سایز روی انواع کت، بافت و مانتو قرار می‌گیرد و برای روزهای خنک پاییز و زمستان گرمای سبک و ظاهر متمایزی فراهم می‌کند.',
    variants: [
      {
        id: 'zarin-free-charcoal',
        label: 'ذغالی دودی · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'ذغالی دودی',
        colorHex: '#27272a',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۴)',
        price: 5400000,
        originalPrice: 6100000,
        stock: 6,
        image: cashmereCapeSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب کشمیر و پشم نرم لطیف' },
      { label: 'سایزبندی', value: 'فری‌سایز با دامنه پوشش سایز ۳۶ تا ۴۴' },
      { label: 'قد شنل', value: '۹۲ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا امکان افزودن مستقیم به سبد خرید بدون انتخاب سایز وجود دارد؟',
        answer: 'بله، این مدل به‌صورت فری‌سایز عرضه می‌شود و مستقیماً قابل افزودن به سبد خرید است.',
      },
    ],
  },
  {
    id: 'zs-scarf-negarestan',
    title: 'شال حریر و ابریشم نگارستان با حاشیه دست‌دوز',
    englishModel: 'ZARSALEHDOOST Negarestan Shawl',
    brandName: 'زهرا صالح‌دوست',
    categoryId: 'scarves',
    categoryLabel: 'شال و روسری',
    image: silkScarfPersianImg,
    gallery: [silkScarfPersianImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'شال قواره بزرگ ابریشم سبک با نقوش هندسی ایرانی و حاشیه‌دوزی ظریف (اطلاعات نمونه).',
    fullDescription:
      'شال نگارستان در ابعاد ۲۰۰×۷۰ سانتی‌متر با چاپ دیجیتال باثبات در ایران تولید شده و مکملی ایده‌آل برای مانتوها و پیراهن‌های کلکسیون زهرا صالح‌دوست است.',
    variants: [
      {
        id: 'negarestan-mono-std',
        label: 'طرح مونوکروم · ۲۰۰ × ۷۰ سانتی‌متر',
        colorName: 'طرح مونوکروم',
        colorHex: '#52525b',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۰۰ × ۷۰ سانتی‌متر',
        price: 2150000,
        stock: 14,
        image: silkScarfPersianImg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'ابریشم و مودال لطیف بدون چروک‌پذیری بالا' },
      { label: 'ابعاد', value: '۲۰۰ × ۷۰ سانتی‌متر' },
      { label: 'مبدأ طراحی', value: 'طراحی و چاپ در ایران' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
