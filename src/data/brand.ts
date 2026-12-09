export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
  onDarkAccent: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'zarsalehdoost',
  persianName: 'زهرا صالح‌دوست',
  latinName: 'ZARSALEHDOOST',
  domainTitle: 'پوشاک زنانه و طراحی خاص ایرانی',
  slogan: 'اصالت طراحی ایرانی، استایل مدرن',
  description:
    'پیش‌نمایش فروشگاه اینترنتی زهرا صالح‌دوست — عرضه محصولات پوشاک زنانه برند ایرانی با طراحی‌های خاص، برش‌های مزونی مدرن و تکیه بر تولید باکیفیت داخلی.',
  previewNotice:
    'پیشنمایش طراحی؛ محصولات، مشخصات، موجودی و قیمتها نمونه و غیرقطعی هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/925847022_18108551477341188_3493299573980609327_n_1ddc4e6c.jpg`,
  palette: {
    primary: '#18181b',
    primaryHover: '#27272a',
    primarySoft: 'rgba(24, 24, 27, 0.08)',
    secondary: '#3f3f46',
    background: '#fafafa',
    surface: '#ffffff',
    surfaceAlt: '#f4f4f5',
    text: '#111113',
    muted: '#52525b',
    border: '#e4e4e7',
    dark: '#141416',
    darkElevated: '#202024',
    onDarkAccent: '#e4e4e7',
  },
  searchKeywords: [
    'مانتو مزونی',
    'پیراهن ابریشم',
    'کت و بلیزر',
    'شال و روسری ایرانی',
    'کیف چرم دست‌دوز',
    'ست کتان',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
  root.style.setProperty('--brand-on-dark-accent', palette.onDarkAccent);
}
