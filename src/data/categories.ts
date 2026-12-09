export type CategoryId =
  | 'all'
  | 'manteau'
  | 'dresses'
  | 'outerwear'
  | 'scarves'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام طراحی‌های منتخب پوشاک زنانه و اکسسوری برند ایرانی زهرا صالح‌دوست',
  },
  {
    id: 'manteau',
    title: 'مانتو و شلوار',
    shortTitle: 'مانتو',
    description: 'مانتوهای برش‌دار مزونی و شلوارهای پارچه‌ای دوخت ایران',
  },
  {
    id: 'dresses',
    title: 'پیراهن و ست',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های ابریشم‌کرپ مجلسی و ست‌های کتان مدرن',
  },
  {
    id: 'outerwear',
    title: 'کت و شنل',
    shortTitle: 'کت و شنل',
    description: 'کت‌های بلیزر با جزئیات ژاکارد ایرانی و شنل‌های کشمیر',
  },
  {
    id: 'scarves',
    title: 'شال و روسری',
    shortTitle: 'شال و روسری',
    description: 'شال و روسری‌های ابریشم توییل با نقش‌مایه‌های معماری ایرانی',
  },
  {
    id: 'accessories',
    title: 'کیف و اکسسوری',
    shortTitle: 'کیف',
    description: 'کیف‌های چرم دست‌دوز و اکسسوری‌های تکمیل‌کننده استایل',
  },
];
