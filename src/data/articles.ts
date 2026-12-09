import heroCollectionImg from '../assets/images/hero_zarsalehdoost_collection_1796808566670.jpg';
import manteauCharcoalImg from '../assets/images/product_manteau_charcoal_1796808566270.jpg';
import silkScarfPersianImg from '../assets/images/product_silk_scarf_persian_1796808568162.jpg';
import velvetBlazerImg from '../assets/images/product_velvet_blazer_1796808567994.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-iranian-identity',
    title: 'چگونه نقش‌مایه‌های ایرانی را در استایل مدرن و مینیمال بانوان به کار ببریم؟',
    excerpt:
      'نگاهی به تلفیق دوخت ساختاریافته معاصر با جزئیات ظریف سوزن‌دوزی، ژاکارد بته‌جقه و هندسه معماری ایران.',
    content: [
      'پوشاک معاصر ایرانی زمانی بیشترین اثرگذاری را دارد که ریشه‌های هنری آن بدون شلوغی اضافی و در قالب برش‌های تمیز و امروزی بازخوانی شود.',
      'استفاده از سوزن‌دوزی هم‌رنگ روی سرآستین مانتو یا پارچه ژاکارد بته‌جقه در یقه یک کت بلیزر مونوکروم، به لباس شخصیتی متمایز و اصیل می‌بخشد.',
      'در کلکسیون زهرا صالح‌دوست، هدف ساخت قطعاتی است که هم در محیط کار و مهمانی کاربردی باشند و هم از طراحی و تولید باکیفیت داخلی حمایت کنند.',
    ],
    author: 'تحریریه زهرا صالح‌دوست',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroCollectionImg,
    featured: true,
  },
  {
    id: 'art-capsule-wardrobe',
    title: 'اصول ساخت کمد لباس کپسولی با پالت مونوکروم مشکی، نقره‌ای و عاجی',
    excerpt: 'با چند قطعه کلیدی می‌توان ده‌ها استایل شیک، هماهنگ و ماندگار ساخت.',
    content: [
      'پالت رنگی مونوکروم شامل مشکی، زغالی، طوسی و عاجی امکان ست‌کردن سریع تمام قطعات کمد لباس را بدون نگرانی از ناهماهنگی رنگ فراهم می‌کند.',
      'ترکیب یک مانتوی ساختاریافته، شلوار پیلی‌دار خوش‌فرم و یک روسری ابریشم طرح‌دار کافی است تا استایل روزانه به استایلی رسمی تبدیل شود.',
    ],
    author: 'استودیو طراحی',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: manteauCharcoalImg,
  },
  {
    id: 'art-silk-care',
    title: 'راهنمای نگهداری از شال و روسری‌های ابریشم توییل و لباس‌های پلیسه',
    excerpt: 'روش صحیح شست‌وشو، اتوکشی بخار و نگهداری در کمد برای افزایش عمر الیاف ظریف.',
    content: [
      'الیاف ابریشم طبیعی و پارچه‌های پلیسه حرارتی به حرارت مستقیم اتو و شوینده‌های قوی حساس هستند.',
      'برای حفظ درخشش و لطافت، شست‌وشوی دستی کوتاه با آب خنک یا سپردن به خشکشویی معتبر و نگهداری روی چوب‌لباسی پارچه‌ای بهترین گزینه است.',
    ],
    author: 'تحریریه زهرا صالح‌دوست',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: silkScarfPersianImg,
  },
  {
    id: 'art-tailoring-fit',
    title: 'تأثیر الگوسازی دقیق و جنس پارچه در ایستایی مانتو و کت بلیزر',
    excerpt: 'چرا نوع لایی‌چسب، آستر تنفس‌پذیر و خط شانه کیفیت واقعی یک لباس را تعیین می‌کنند؟',
    content: [
      'زیبایی یک کت یا مانتو تنها به ظاهر بیرونی آن نیست؛ الگوی استاندارد سرشانه و آستر ویسکوز سبک باعث می‌شود لباس در طول روز بدون کشیدگی روی بدن بنشیند.',
    ],
    author: 'کارگاه دوخت',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: velvetBlazerImg,
  },
];
