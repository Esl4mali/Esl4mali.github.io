import rawDims from './mediaDimensions.json';
import type { BiText } from '../i18n/content';

export type ProjectCategory = 'identity' | 'packaging' | 'print' | 'social';

export interface MediaPiece {
  src: string;
  thumb: string;
  w: number;
  h: number;
  caption: BiText;
}

export interface Project {
  slug: string;
  category: ProjectCategory;
  featured?: boolean;
  coverContain?: boolean;
  client: string;
  agency?: string;
  year: string;
  title: BiText;
  summary: BiText;
  role: BiText;
  deliverables: BiText;
  markets: BiText;
  outcome: BiText;
  cover: MediaPiece;
  pieces: MediaPiece[];
  video?: {
    src: string;
    poster: string;
    w: number;
    h: number;
  };
}

const dims = rawDims as Record<string, { w: number; h: number }>;

function piece(folder: string, file: string, captionEn: string, captionAr: string): MediaPiece {
  const rel = `media/${folder}/${file}.webp`;
  const thumbRel = `media/${folder}/${file}-thumb.webp`;
  const d = dims[rel] ?? { w: 1200, h: 1200 };
  const hasThumb = Boolean(dims[thumbRel]);
  return {
    src: `./${rel}`,
    thumb: hasThumb ? `./${thumbRel}` : `./${rel}`,
    w: d.w,
    h: d.h,
    caption: { en: captionEn, ar: captionAr },
  };
}

export const PROJECTS: Project[] = [
  // 1. AL RAWNAQ — Identity (2026, Featured)
  {
    slug: 'al-rawnaq-identity',
    category: 'identity',
    featured: true,
    coverContain: true,
    client: 'AL RAWNAQ Perfumes',
    year: '2026',
    title: {
      en: 'Brand Identity System, Fragrance Guides & GCC Catalogues',
      ar: 'نظام الهوية البصرية وأدلة العطور وكتالوجات الخليج',
    },
    summary: {
      en: 'Complete identity architecture for Omani luxury fragrance house AL RAWNAQ — covering brand guidelines, company profile, UAE & Bahrain product catalogues, and dedicated scent story guides for Al Arfaj and Al Wajd.',
      ar: 'بناء الهوية البصرية الكاملة لدار العطور العُمانية «الرونق» — يشمل دليل الهوية، الملف التعريفي، كتالوجات الإمارات والبحرين، وأدلة وصف العطور الخاصة بعطر العرفج وعطر وجد.',
    },
    role: {
      en: 'Lead Brand & Editorial Designer',
      ar: 'مصمم الهوية والتحرير الرئيسي',
    },
    deliverables: {
      en: 'Brand Guidelines, Company Profile, UAE & Bahrain Catalogues, Scent Guides',
      ar: 'دليل الهوية، ملف الشركة، كتالوج الإمارات والبحرين، أدلة العطور',
    },
    markets: {
      en: 'Oman, UAE, Saudi Arabia & Bahrain',
      ar: 'عُمان، الإمارات، السعودية والبحرين',
    },
    outcome: {
      en: 'Unified every retail touchpoint across four GCC markets under one unmistakable emerald-and-gold system.',
      ar: 'توحيد كافة نقاط التواصل والطباعة للعلامة عبر أربع أسواق خليجية ضمن نظام بصري متماسك.',
    },
    cover: piece('al-rawnaq-identity', '01', 'AL RAWNAQ Brand Guidelines cover', 'غلاف دليل الهوية البصرية للرونق'),
    pieces: [
      piece('al-rawnaq-identity', '01', 'AL RAWNAQ Brand Guidelines system', 'نظام ودليل الهوية البصرية للرونق'),
      piece('al-rawnaq-identity', '02', 'Company Profile — "Essence Rooted in Oman"', 'الملف التعريفي للشركة — فخامة تبدأ من الأصل'),
      piece('al-rawnaq-identity', '03', 'Product Catalogue — UAE Edition', 'كتالوج المنتجات — نسخة الإمارات'),
      piece('al-rawnaq-identity', '04', 'Product Catalogue — Bahrain Edition', 'كتالوج المنتجات — نسخة البحرين'),
      piece('al-rawnaq-identity', '05', 'Al Arfaj All-Over Spray — fragrance notes guide', 'دليل عطر العرفج ومكوناته العطرية'),
      piece('al-rawnaq-identity', '06', 'Al Wajd Perfume — fragrance notes & bottle guide', 'دليل عطر وجد وتفاصيل النوتات العطرية'),
    ],
  },

  // 2. AL RAWNAQ — Packaging (2026)
  {
    slug: 'al-rawnaq-packaging',
    category: 'packaging',
    client: 'AL RAWNAQ Perfumes',
    year: '2026',
    title: {
      en: 'Oud, Mist & Ramadan Corporate Gift Packaging Range',
      ar: 'تغليف العطور ومعطرات الشعر وعلبة الهدايا الرمضانية',
    },
    summary: {
      en: 'Bilingual Arabic and English packaging architecture for AL RAWNAQ’s signature perfumes, hair mists, seasonal Ramadan sleeves, and velvet-lined corporate gift coffrets.',
      ar: 'تصميم خطوط التغليف ثنائية اللغة لعطور الرونق ومعطرات الشعر والملابس، بالإضافة إلى أكمام رمضان وعلب الإهداء الرسمية للشركات.',
    },
    role: {
      en: 'Senior Packaging Designer (Arabic & English)',
      ar: 'مصمم تغليف أول (عربي وإنجليزي)',
    },
    deliverables: {
      en: 'Perfume Cartons, Body & Hair Mist Bottles, Ramadan Sleeve, 5-Bottle Gift Box',
      ar: 'علب عطور، عبوات سبراي ومعطر شعر، كم رمضاني، علبة هدايا 5 زجاجات',
    },
    markets: {
      en: 'Oman & GCC Retail',
      ar: 'سلطنة عُمان وأسواق الخليج',
    },
    outcome: {
      en: 'Six distinct SKUs engineered with consistent hierarchy, QR/regulatory compliance, and cohesive shelf presence.',
      ar: 'ستة منتجات متكاملة بهوية رف واضحة ومتوافقة تماماً مع متطلبات الطباعة والتشريعات.',
    },
    cover: piece('al-rawnaq-packaging', '01', 'Qimmah 120ml perfume carton', 'علبة عطر قمة 120 مل'),
    pieces: [
      piece('al-rawnaq-packaging', '01', 'Qimmah 120ml luxury carton', 'علبة عطر قمة 120 مل'),
      piece('al-rawnaq-packaging', '02', 'Mamnoon 120ml perfume box', 'علبة عطر ممنون 120 مل'),
      piece('al-rawnaq-packaging', '03', 'Grape Musk all-over spray packaging', 'تغليف معطر مسك العنب'),
      piece('al-rawnaq-packaging', '04', 'Abeer Alward hair mist bottle & artwork', 'تصميم عبوة معطر الشعر عبير الورد'),
      piece('al-rawnaq-packaging', '05', 'Ramadan Mubarak seasonal gift sleeve', 'الغلاف الموسمي لهدايا رمضان المبارك'),
      piece('al-rawnaq-packaging', '06', 'Corporate 5-bottle presentation gift box', 'صندوق الهدايا الرسمي للشركات (5 عطور)'),
    ],
  },

  // 3. Thannah — Packaging (2025, Featured + Video + New Mockups)
  {
    slug: 'thannah-packaging',
    category: 'packaging',
    featured: true,
    client: 'Thannah Coffee',
    year: '2025',
    title: {
      en: 'Saudi Specialty Coffee, Capsule & Spice Packaging Family',
      ar: 'منظومة تغليف القهوة السعودية المختصة والكبسولات والبهارات',
    },
    summary: {
      en: 'Complete packaging ecosystem for Saudi coffee brand Thannah — uniting regional roasts (Northern, Southern, Saffron, Clove, Blonde, Cardamom), 10-capsule boxes, tea & spice cartons, carrier bags, and a bilingual product catalogue.',
      ar: 'منظومة تغليف شاملة لعلامة القهوة السعودية «ثنة» — تشمل خلطات القهوة الشمالية والجنوبية والزعفران والقرنفل والأشقر والهيل، وعلب الكبسولات والشاي والهيل وأكياس التقديم وكتالوج المنتجات.',
    },
    role: {
      en: 'Senior Packaging & Brand Designer',
      ar: 'مصمم تغليف وهوية أول',
    },
    deliverables: {
      en: 'Coffee Pouches, Rigid Boxes, Capsule Boxes, Spice Cartons, Carrier Bag, Catalogue',
      ar: 'أكياس قهوة، علب فاخرة، علب كبسولات، كراتين شاي وهيل، حقيبة ورقية، كتالوج',
    },
    markets: {
      en: 'Saudi Arabia',
      ar: 'المملكة العربية السعودية',
    },
    outcome: {
      en: 'Delivered a full retail & hospitality family carried smoothly into physical production and video campaigns.',
      ar: 'بناء عائلة منتجات متكاملة تم تنفيذها فعلياً في الإنتاج الفعلي وحملات الفيديو التسويقية.',
    },
    cover: piece('thannah-packaging', '03', 'Thannah Clove Saudi Coffee box', 'علبة قهوة ثنة بالقرنفل'),
    video: {
      src: './media/thannah-packaging/thannah-reel.mp4',
      poster: './media/thannah-packaging/thannah-reel-poster.webp',
      w: 720,
      h: 1280,
    },
    pieces: [
      piece('thannah-packaging', '13', 'Blonde Saudi Coffee 250g pouch — studio render', 'كيس القهوة السعودية الأشقر 250 جم'),
      piece('thannah-packaging', '14', 'Cardamom Saudi Coffee 250g pouch — studio render', 'كيس القهوة السعودية بالهيل 250 جم'),
      piece('thannah-packaging', '15', 'Saffron Saudi Coffee 250g pouch — studio render', 'كيس القهوة السعودية بالزعفران 250 جم'),
      piece('thannah-packaging', '16', 'Complete 6-blend coffee & tea capsule line', 'تشكيلة علب كبسولات القهوة والشاي الستة'),
      piece('thannah-packaging', '02', 'Saffron Saudi Coffee box', 'علبة القهوة بالزعفران'),
      piece('thannah-packaging', '03', 'Clove Saudi Coffee box', 'علبة القهوة بالقرنفل'),
      piece('thannah-packaging', '04', 'Southern Saudi Coffee 450g pouch', 'كيس القهوة السعودية الجنوبية 450 جم'),
      piece('thannah-packaging', '05', 'Northern Saudi Coffee 450g pouch', 'كيس القهوة السعودية الشمالية 450 جم'),
      piece('thannah-packaging', '06', 'Tea 400g carton', 'عبوة الشاي الفاخر 400 جم'),
      piece('thannah-packaging', '07', 'Cardamom 250g carton', 'عبوة الهيل الفاخر 250 جم'),
      piece('thannah-packaging', '08', 'Retail carrier bag (45×76 cm)', 'حقيبة التسوق الورقية (45×76 سم)'),
      piece('thannah-packaging', '10', 'Green roast coffee pouch edition', 'تصميم كيس القهوة بالنسخة الخضراء'),
      piece('thannah-packaging', '11', 'Gold roast coffee pouch edition', 'تصميم كيس القهوة بالنسخة الذهبية'),
      piece('thannah-packaging', '12', 'Saudi coffee capsule carton', 'علبة كبسولات القهوة السعودية'),
      piece('thannah-packaging', '01', 'Thannah Product Catalogue cover', 'غلاف كتالوج منتجات ثنة'),
    ],
  },

  // 4. Eden — Identity (2025-2026)
  {
    slug: 'eden-identity',
    category: 'identity',
    coverContain: true,
    client: 'Eden Fragrances',
    year: '2025–2026',
    title: {
      en: 'Luxury Fragrance Visual Identity & Brand Guidelines',
      ar: 'الهوية البصرية ودليل العلامة لعطور إيدن',
    },
    summary: {
      en: 'Gold-foil serif wordmark, architectural arch key visual, retail mall columns, and comprehensive brand guideline & profile for fragrance house Eden.',
      ar: 'تصميم الشعار الذهبي الفاخر، الهوية البصرية المعمارية، أعمدة المجمعات التجارية، ودليل العلامة والملف التعريفي لدار عطور إيدن.',
    },
    role: {
      en: 'Brand Identity Designer',
      ar: 'مصمم الهوية البصرية',
    },
    deliverables: {
      en: 'Logo System, Brand Guidelines, Brand Profile, Mall Column Visuals',
      ar: 'نظام الشعار، دليل العلامة، الملف التعريفي، تصاميم أعمدة المعارض',
    },
    markets: {
      en: 'GCC Luxury Retail',
      ar: 'سوق العطور الخليجي',
    },
    outcome: {
      en: 'Established a luminous botanical-luxury aesthetic that scales seamlessly from embossed packaging to 3-meter mall columns.',
      ar: 'تأسيس هوية عطرية راقية تحافظ على قوتها من النقش البارز على العلب حتى أعمدة المجمعات التجارية.',
    },
    cover: piece('eden-identity', '01', 'Eden Brand Guidelines cover', 'غلاف دليل الهوية البصرية لعطور إيدن'),
    pieces: [
      piece('eden-identity', '01', 'Eden Brand Guidelines cover', 'غلاف دليل الهوية البصرية لعطور إيدن'),
      piece('eden-identity', '02', 'Eden Brand Profile presentation', 'الملف التعريفي لعلامة إيدن'),
      piece('eden-identity', '03', 'Scarlet Flame mall column installation', 'تطبيق الهوية على عمود عرض بالمول'),
      piece('eden-identity', '04', 'Primary gold wordmark & lockup', 'الشعار الذهبي الرئيسي ونظام الاستخدام'),
    ],
  },

  // 5. Eden — Packaging (2025-2026)
  {
    slug: 'eden-packaging',
    category: 'packaging',
    client: 'Eden Fragrances',
    year: '2025–2026',
    title: {
      en: 'Pyramid Fragrance Box, Scent Card & Boutique Collateral',
      ar: 'علبة العطر الهرمية وبطاقة النوتات ومطبوعات البوتيك',
    },
    summary: {
      en: 'Bespoke matte-black pyramid box with olfactory note hierarchy for Spicy Rouge, hanging scent note card, Arabic packaging edition, boutique opening invitation, and Royal Scent collection boxes.',
      ar: 'تصميم علبة هرمية مبتكرة توضح هرم النوتات العطرية لعطر Spicy Rouge، مع بطاقة التعريف المعلقة، دعوة افتتاح البوتيك، وعلب مجموعة Royal Scent.',
    },
    role: {
      en: 'Packaging & Print Designer',
      ar: 'مصمم التغليف والمطبوعات',
    },
    deliverables: {
      en: 'Pyramid Structural Box, Scent Note Card, Boutique Invitation, Royal Scent Boxes',
      ar: 'علبة هرمية، بطاقة نوتات، دعوة افتتاح، علب Royal Scent',
    },
    markets: {
      en: 'GCC Retail & Boutique Launch',
      ar: 'إطلاق المتجر والأسواق الخليجية',
    },
    outcome: {
      en: 'Translated the fragrance pyramid concept directly into structural packaging and tactile VIP print pieces.',
      ar: 'تحويل مفهوم الهرم العطري إلى تصميم تغليف هندسي متفرد وتجربة فتح مميزة للعملاء.',
    },
    cover: piece('eden-packaging', '02', 'Spicy Rouge pyramid fragrance box', 'العلبة الهرمية لعطر Spicy Rouge'),
    pieces: [
      piece('eden-packaging', '02', 'Spicy Rouge pyramid fragrance box', 'العلبة الهرمية لعطر Spicy Rouge'),
      piece('eden-packaging', '01', 'Hanging scent-notes card', 'بطاقة النوتات العطرية المعلقة'),
      piece('eden-packaging', '05', 'Royal Scent collector boxes', 'علب مجموعة Royal Scent الفاخرة'),
      piece('eden-packaging', '03', 'Store opening VIP invitation', 'بطاقة دعوة افتتاح البوتيك'),
      piece('eden-packaging', '04', 'Botanical pattern print application', 'تطبيق النقش النباتي على المطبوعات'),
    ],
  },

  // 6. Sard Studio — Brand Guidelines & Profiles (2025-2026, NEW!)
  {
    slug: 'sard-brand-identities',
    category: 'identity',
    coverContain: true,
    client: 'Multiple Brands (Dida · Le Sultana · FIT · Le Emris)',
    agency: 'Sard Studio',
    year: '2025–2026',
    title: {
      en: 'Brand Guidelines, Monograms & Corporate Profiles',
      ar: 'أدلة الهوية والشعارات والملفات التعريفية للشركات',
    },
    summary: {
      en: 'Multi-client identity work developed with Sard Studio: Dida Underwear rebrand and grid guidelines, Le Sultana cosmetics monogram and boutique visuals, Le Emris emblem presentation, and Future IT (FIT) 2026 Smart Home Company Profile.',
      ar: 'مجموعة هويات بصرية عبر سرد ستوديو: إعادة تصميم وهوية Dida Underwear بدليل إرشادي كامل، هوية وتغليف مستحضرات Le Sultana، شعار Le Emris، والملف التعريفي لعام 2026 لشركة Future IT للأنظمة الذكية.',
    },
    role: {
      en: 'Senior Brand Identity Designer (Agency)',
      ar: 'مصمم هوية أول (بالتعاون مع الوكالة)',
    },
    deliverables: {
      en: 'Logo Construction Grids, Brand Books, Corporate Profiles, Packaging Previews',
      ar: 'شبكات بناء الشعار، أدلة الهوية، ملفات الشركات، تطبيقات التغليف',
    },
    markets: {
      en: 'Saudi Arabia & Egypt',
      ar: 'المملكة العربية السعودية ومصر',
    },
    outcome: {
      en: 'Delivered four distinct brand languages spanning fashion, cosmetics, luxury retail, and smart-building technology.',
      ar: 'إنجاز أربع هويات متباينة المجالات من الأزياء والتجميل إلى حلول المنازل الذكية.',
    },
    cover: piece('sard-identities', '02-dida-logo', 'Dida rebrand wordmark & infinity detail', 'شعار Dida الجديد بتكامل رمز اللانهاية'),
    pieces: [
      piece('sard-identities', '01-dida-cover', 'Dida Brand Guidelines cover', 'غلاف دليل هوية Dida'),
      piece('sard-identities', '02-dida-logo', 'Dida primary logo & brand essence', 'شعار Dida الرئيسي على الخلفية الداكنة'),
      piece('sard-identities', '03-dida-grid', 'Dida typographic grid construction', 'الشبكة الهندسية لبناء شعار Dida'),
      piece('sard-identities', '04-le-sultana', 'Le Sultana identity, monogram & cosmetics packaging', 'هوية Le Sultana وتطبيقات البوتيك والتغليف'),
      piece('sard-identities', '05-le-emris', 'Le Emris brand mark presentation', 'عرض الهوية البصرية لعلامة Le Emris'),
      piece('sard-identities', '06-fit-cover', 'Future IT (FIT) 2026 Company Profile cover', 'غلاف الملف التعريفي لشركة Future IT 2026'),
      piece('sard-identities', '07-fit-about', 'FIT Company Profile — About, Vision & Mission spread', 'صفحة الرؤية والرسالة لشركة FIT'),
      piece('sard-identities', '08-fit-services', 'FIT Company Profile — Services & Smart Automation', 'صفحة الخدمات والأنظمة الذكية لشركة FIT'),
    ],
  },

  // 7. OSO & Hoito — Packaging (2025)
  {
    slug: 'oso-packaging',
    category: 'packaging',
    client: 'OSO & Hoito',
    year: '2025',
    title: {
      en: '9-SKU Home Care, Kids, Auto & Scalp Care Packaging Line',
      ar: 'خط تغليف متكامل من 9 منتجات للعناية المنزلية والشعر',
    },
    summary: {
      en: 'Bilingual retail packaging range spanning OSO 2.5kg detergent tubs, 50ml kids & car-care sprays, sleep mist, and the clinical Hoito SuperFood scalp and hair-loss carton & label system.',
      ar: 'منظومة تغليف ثنائية اللغة تشمل عبوات مسحوق أوسو 2.5 كجم، بخاخات الأطفال والسيارات 50 مل، بخاخ الاسترخاء، وخط Hoito للعناية بفروة الرأس والشعر.',
    },
    role: {
      en: 'Packaging Designer (Arabic & English)',
      ar: 'مصمم تغليف (عربي وإنجليزي)',
    },
    deliverables: {
      en: 'Tub Artwork, 50ml Spray Labels, Folding Cartons, Ingredient & Regulatory Layouts',
      ar: 'تصاميم الجرادل، ملصقات البخاخات، العلب الكرتونية، وتنسيق المكونات',
    },
    markets: {
      en: 'Regional Retail & Pharmacy',
      ar: 'أسواق التجزئة والصيدليات',
    },
    outcome: {
      en: 'Harmonized nine varied container formats into clear color-coded sub-lines ready for mass manufacturing.',
      ar: 'توحيد تسعة أحجام وعبوات مختلفة ضمن تصنيف لوني واضح جاهز للتصنيع التجاري.',
    },
    cover: piece('oso-packaging', '01', 'OSO 2.5kg washing powder tub', 'عبوة مسحوق غسيل أوسو 2.5 كجم'),
    pieces: [
      piece('oso-packaging', '01', 'OSO 2.5kg washing powder tub', 'عبوة مسحوق غسيل أوسو 2.5 كجم'),
      piece('oso-packaging', '02', 'OSO Kids Passion 50ml mist', 'بخاخ الأطفال Kids Passion 50 مل'),
      piece('oso-packaging', '08', 'OSO Kids Adventure 50ml mist', 'بخاخ الأطفال Kids Adventure 50 مل'),
      piece('oso-packaging', '09', 'OSO Kids Radiance 50ml mist', 'بخاخ الأطفال Kids Radiance 50 مل'),
      piece('oso-packaging', '03', 'OSO CarCare Confident 50ml spray', 'معطر السيارات CarCare 50 مل'),
      piece('oso-packaging', '04', 'OSO Relaxation & Sleeping spray', 'بخاخ الاسترخاء والنوم 50 مل'),
      piece('oso-packaging', '05', 'Hoito SuperFood Scalp & Hair Toner box', 'علبة تونر Hoito للعناية بفروة الرأس'),
      piece('oso-packaging', '06', 'Hoito Anti-Hair Loss Oil 50ml bottle label', 'ملصق زيت Hoito المقاوم لتساقط الشعر'),
      piece('oso-packaging', '07', 'Hoito Oil-Based Face Cleanser carton', 'علبة الغسول الزيتي للوجه من Hoito'),
    ],
  },

  // 8. Gloly (قلولي) — Packaging (2026)
  {
    slug: 'gloly-packaging',
    category: 'packaging',
    client: 'Gloly (قلولي)',
    year: '2026',
    title: {
      en: 'Skincare, Body Care & Makeup Brush Packaging',
      ar: 'تغليف منتجات العناية بالبشرة والجسم وفرش التجميل',
    },
    summary: {
      en: 'Minimalist bilingual bottle labels, box packaging, and brand mark crafted for Gloly’s retail beauty portfolio — featuring Amande body care, Studio17 brush set packaging, and the Bellyes logo.',
      ar: 'تصاميم عبوات وملصقات أنيقة ثنائية اللغة لمحفظة علامة «قلولي» التجارية — تشمل منتجات Amande، طقم فرش Studio17، وشعار Bellyes.',
    },
    role: {
      en: 'Packaging & Identity Designer',
      ar: 'مصمم تغليف وهوية',
    },
    deliverables: {
      en: 'Bottle Labels, Brush Set Box, Brand Mark Refresh',
      ar: 'ملصقات العبوات، علبة طقم الفرش، تصميم الشعار',
    },
    markets: {
      en: 'Saudi Arabia Retail & E-Commerce',
      ar: 'سوق التجزئة والتجارة الإلكترونية بالسعودية',
    },
    outcome: {
      en: 'Elevated shelf elegance across five beauty SKUs with clean bilingual typography.',
      ar: 'إبراز أناقة العرض عبر خمسة منتجات تجميل بتوزيع خطي متوازن بالعربية والإنجليزية.',
    },
    cover: piece('gloly-packaging', '01', 'Amande Turkish Rose Body Mist', 'معطر الجسم Amande بالورد التركي'),
    pieces: [
      piece('gloly-packaging', '01', 'Amande Turkish Rose Body Mist', 'معطر الجسم Amande بالورد التركي'),
      piece('gloly-packaging', '02', 'Amande Satin Oud Shower Gel', 'جل استحمام Amande برائحة العود الساتان'),
      piece('gloly-packaging', '04', 'Amande Lily of the Valley Shower Gel', 'جل استحمام Amande بزنبق الوادي'),
      piece('gloly-packaging', '03', 'Studio17 Eye Makeup Brush Set box', 'علبة طقم فرش العيون Studio17'),
      piece('gloly-packaging', '05', 'Bellyes maternal care brand logo', 'شعار علامة Bellyes للعناية بالأمومة'),
    ],
  },

  // 9. Sard Studio — Packaging (2025)
  {
    slug: 'sard-packaging',
    category: 'packaging',
    client: 'Hala Olive Oil & Dida',
    agency: 'Sard Studio',
    year: '2025',
    title: {
      en: 'Hala Extra Virgin Olive Oil Tins & Dida Retail Bag',
      ar: 'عبوات زيت زيتون هلا المعدنية وحقيبة تسوق Dida',
    },
    summary: {
      en: 'Export-grade 3L and 10L olive oil tin packaging featuring botanical illustration and multilingual compliance panels, paired with Dida’s navy retail carrier bag.',
      ar: 'تصميم عبوات صفيح زيت الزيتون البكر الممتاز سعة 3 و10 لتر برسوم توضيحية وبيانات غذائية متعددة اللغات، إلى جانب حقيبة تسوق Dida.',
    },
    role: {
      en: 'Packaging Designer (via Sard Studio)',
      ar: 'مصمم تغليف (عبر سرد ستوديو)',
    },
    deliverables: {
      en: '3L & 10L Metal Tin Artwork, Promotional Banner, Retail Carrier Bag',
      ar: 'تصميم عبوات صفيح 3 و10 لتر، بانر ترويجي، حقيبة تسوق',
    },
    markets: {
      en: 'Mediterranean & GCC Export',
      ar: 'التصدير والأسواق الإقليمية',
    },
    outcome: {
      en: 'Positioned Hala Olive Oil as a heritage gourmet staple with high shelf visibility.',
      ar: 'تقديم زيت زيتون هلا بمظهر تراثي فاخر يبرز بوضوح على أرفف السوبرماركت.',
    },
    cover: piece('sard-packaging', '01', 'Hala Extra Virgin Olive Oil 3-litre tin', 'عبوة زيت زيتون هلا البكر 3 لتر'),
    pieces: [
      piece('sard-packaging', '01', 'Hala Extra Virgin Olive Oil 3L tin', 'عبوة زيت زيتون هلا 3 لتر'),
      piece('sard-packaging', '02', 'Hala Olive Oil 10L foodservice tin', 'عبوة زيت زيتون هلا 10 لتر'),
      piece('sard-packaging', '03', '3L tin back panel & nutrition details', 'الوجه الخلفي لعبوة الـ 3 لتر'),
      piece('sard-packaging', '04', 'Hala Olive promotional web banner', 'بانر الحملة الترويجية لزيت هلا'),
      piece('sard-packaging', '06', 'Dida cotton underwear retail bag', 'حقيبة تسوق Dida للملابس القطنية'),
    ],
  },

  // 10. iOud — Packaging & Product System (2025)
  {
    slug: 'ioud-packaging',
    category: 'packaging',
    coverContain: true,
    client: 'Intelligent Oud Co. (iOud)',
    year: '2025',
    title: {
      en: 'Smart Incense Product Visualization & Desk Calendar',
      ar: 'عرض منتجات العود الذكي وتصميم تقويم المكتب السنوي',
    },
    summary: {
      en: 'Technical packaging specification sheets, 3D product visualization for iOud Rosha incense sticks, and a custom 2025 A3 corporate desk calendar.',
      ar: 'بطاقات المواصفات الفنية والتغليف لأعواد البخور الذكي iOud Rosha، وتصميم تقويم المكتب السنوي A3 لعام 2025.',
    },
    role: {
      en: 'Senior Graphic Designer',
      ar: 'مصمم جرافيك أول',
    },
    deliverables: {
      en: 'Packaging Spec Sheet, Product Render, A3 Desk Calendar, Seasonal Poster',
      ar: 'ورقة مواصفات التغليف، عرض المنتج، تقويم A3، بوستر موسمي',
    },
    markets: {
      en: 'Saudi Arabia & International',
      ar: 'السعودية والأسواق الدولية',
    },
    outcome: {
      en: 'Streamlined factory-to-marketing handoff with exact dimensional spec sheets.',
      ar: 'تسهيل التواصل بين التصنيع والتسويق عبر لوحات مواصفات وأبعاد دقيقة.',
    },
    cover: piece('ioud-packaging', '01', 'iOud Rosha product & box visualization', 'لوحة عرض ومواصفات منتج iOud Rosha'),
    pieces: [
      piece('ioud-packaging', '01', 'iOud Rosha 16-stick box & spec sheet', 'مواصفات وتغليف علبة iOud Rosha'),
      piece('ioud-packaging', '02', 'iOud 2025 A3 corporate desk calendar', 'تقويم المكتب السنوي A3 لعام 2025'),
      piece('ioud-packaging', '03', 'iOud winter seasonal campaign poster', 'بوستر حملة الشتاء للعود الذكي'),
    ],
  },

  // 11. AL RAWNAQ — Print & GCC Campaigns (2026, Featured)
  {
    slug: 'al-rawnaq-print',
    category: 'print',
    featured: true,
    client: 'AL RAWNAQ Perfumes',
    year: '2026',
    title: {
      en: '4-Country GCC Retail Campaigns & Muscat Hoarding',
      ar: 'حملات المطبوعات عبر 4 دول خليجية ولوحة افتتاح مسقط',
    },
    summary: {
      en: 'Large-format outdoor hoardings, mall lightboxes, exhibition roll-ups, and national day retail campaigns executed across Oman, UAE, Saudi Arabia, and Bahrain.',
      ar: 'لوحات طرق خارجية، صناديق إضاءة بالمولات، رول أب معارض، وحملات الأعياد الوطنية في سلطنة عُمان والإمارات والسعودية والبحرين.',
    },
    role: {
      en: 'Senior Print & Campaign Designer',
      ar: 'مصمم مطبوعات وحملات أول',
    },
    deliverables: {
      en: 'Outdoor Hoarding, National Day Banners, Mall Lightboxes, Expo Roll-Ups',
      ar: 'لوحة طرق بمسقط، بانرات الأعياد الوطنية، لايت بوكس، رول أب إكسبو',
    },
    markets: {
      en: 'Oman, UAE, Saudi Arabia & Bahrain',
      ar: 'عُمان، الإمارات، السعودية والبحرين',
    },
    outcome: {
      en: 'Delivered high-visibility street and mall presence tailored to each Gulf market’s national occasions.',
      ar: 'حضور بصري لافت في الشوارع والمولات مخصص لكل مناسبة وطنية في دول الخليج الأربع.',
    },
    cover: piece('al-rawnaq-print', '01', 'Oman National Day outdoor banner', 'بانر العيد الوطني العُماني'),
    pieces: [
      piece('al-rawnaq-print', '01', 'Oman National Day storefront banner', 'بانر اليوم الوطني العُماني'),
      piece('al-rawnaq-print', '06', 'Grand Opening site hoarding — Muscat', 'لوحة الافتتاح الكبرى — مسقط'),
      piece('al-rawnaq-print', '02', 'UAE Eid Al Etihad mall lightbox', 'صندوق إضاءة عيد الاتحاد — الإمارات'),
      piece('al-rawnaq-print', '03', 'Sharjah Expo exhibition roll-up', 'رول أب معرض إكسبو الشارقة'),
      piece('al-rawnaq-print', '04', 'Saudi National Day 1+1 campaign banner', 'حملة اليوم الوطني السعودي 1+1'),
      piece('al-rawnaq-print', '05', 'Bahrain 50% seasonal exhibition poster', 'ملصق تخفيضات معرض البحرين 50%'),
    ],
  },

  // 12. Myrath Agency — MasHub Holding Exhibition Stands & Identity (2025-2026)
  {
    slug: 'myrath-exhibition-stands',
    category: 'print',
    client: 'MasHub Holding',
    agency: 'Myrath Agency',
    year: '2025–2026',
    title: {
      en: 'Exhibition Booths & Corporate Brand Identity for MasHub Holding',
      ar: 'تصميم أجنحة المعارض والهوية المؤسسية لشركة MasHub Holding',
    },
    summary: {
      en: '3D exhibition stand showcase graphics, corporate identity presentation, and company profile crafted for MasHub Holding — highlighting bespoke stands for Schneider Electric, MSD Oncology (Keytruda), and Parkville.',
      ar: 'تصميم العروض البصرية لأجنحة المعارض والملف التعريفي والهوية المؤسسية لشركة MasHub Holding — يشمل أجنحة Schneider Electric وMSD Oncology وParkville.',
    },
    role: {
      en: 'Senior Exhibition & Brand Designer (via Myrath Agency)',
      ar: 'مصمم معارض وهوية أول (عبر وكالة ميراث)',
    },
    deliverables: {
      en: 'Exhibition Stand Key Visuals, Company Profile, Brand Identity Deck',
      ar: 'تصاميم عروض أجنحة المعارض، ملف الشركة التعريفي، عرض الهوية البصرية',
    },
    markets: {
      en: 'Egypt & Regional Trade Shows',
      ar: 'مصر والمعارض الإقليمية',
    },
    outcome: {
      en: 'Unified MasHub Holding’s pharmaceutical and industrial exhibition portfolio under a cohesive royal-violet visual system.',
      ar: 'توحيد عرض أجنحة المعارض الطبية والصناعية لشركة MasHub ضمن هوية بصرية موحدة.',
    },
    cover: piece('myrath-agency', '03', 'Parkville exhibition booth showcase', 'عرض جناح معرض Parkville'),
    pieces: [
      piece('myrath-agency', '01', 'Schneider Electric exhibition stand — "Future Ready"', 'جناح معرض Schneider Electric'),
      piece('myrath-agency', '02', 'MSD Oncology / Keytruda medical booth', 'جناح معرض MSD Oncology الطبي'),
      piece('myrath-agency', '03', 'Parkville Booth — dual-pavilion showcase', 'جناح معرض Parkville — عرض مزدوج'),
      piece('myrath-agency', '07', 'Parkville Booth — front structural angle', 'جناح معرض Parkville — زاوية أمامية'),
      piece('myrath-agency', '04', 'Schneider Electric lounge pavilion', 'جناح الضيافة لـ Schneider Electric'),
      piece('myrath-agency', '05', 'MasHub Holding Company Profile cover', 'غلاف الملف التعريفي لشركة MasHub'),
      piece('myrath-agency', '06', 'MasHub Brand Identity title spread', 'عرض الهوية البصرية لشركة MasHub'),
    ],
  },

  // 13. Eden — Large-Format Print (2025-2026)
  {
    slug: 'eden-print',
    category: 'print',
    client: 'Eden Fragrances',
    year: '2025–2026',
    title: {
      en: 'Large-Format Mall Posters & Boutique Storefront Banners',
      ar: 'ملصقات المولات الكبرى ولافتة واجهة متجر إيدن',
    },
    summary: {
      en: 'High-contrast large-format posters (550×110 cm and 100×241 cm) and boutique storefront signage engineered for instant readability across busy shopping malls.',
      ar: 'بوسترات عرض ضخمة (550×110 سم و100×241 سم) ولافتة واجهة المتجر مصممة لوضوح القراءة من مسافات بعيدة داخل المجمعات التجارية.',
    },
    role: {
      en: 'Large-Format Print Designer',
      ar: 'مصمم مطبوعات المساحات الكبرى',
    },
    deliverables: {
      en: '550×110 cm Poster, 100×241 cm Vertical Banner, Storefront Signage',
      ar: 'بوستر 550×110 سم، بانر طولي 100×241 سم، لافتة واجهة المتجر',
    },
    markets: {
      en: 'GCC Malls & Boutiques',
      ar: 'المجمعات التجارية بالخليج',
    },
    outcome: {
      en: 'Elevated boutique footfall visibility for flagship scents XO Elixir and Scarlet Flame.',
      ar: 'تعزيز الظهور البصري لعطري XO Elixir وScarlet Flame في واجهات المتاجر.',
    },
    cover: piece('eden-print', '01', 'XO Elixir wide poster (550×110 cm)', 'بوستر XO Elixir العرضي (550×110 سم)'),
    pieces: [
      piece('eden-print', '01', 'XO Elixir large-format poster (550×110 cm)', 'بوستر XO Elixir الكبير (550×110 سم)'),
      piece('eden-print', '02', 'Scarlet Flame vertical mall banner (100×241 cm)', 'بانر Scarlet Flame الطولي (100×241 سم)'),
      piece('eden-print', '03', 'XO Elixir boutique storefront fascia banner', 'لافتة واجهة متجر XO Elixir'),
    ],
  },

  // 14. iOud — Seasonal Print (2025)
  {
    slug: 'ioud-print',
    category: 'print',
    client: 'Intelligent Oud Co. (iOud)',
    year: '2025',
    title: {
      en: 'Saudi Founding Day & Eid Al-Adha Campaign Posters',
      ar: 'بوسترات يوم التأسيس السعودي وعيد الأضحى للعود الذكي',
    },
    summary: {
      en: '90×140 cm in-store and mall seasonal campaign posters celebrating Saudi Founding Day ("Our Story") and Eid Al-Adha, paired with Hamsat Al Oud social artwork.',
      ar: 'بوسترات حملات موسمية مقاس 90×140 سم لاحتفالات يوم التأسيس السعودي (يوم بدينا) وعيد الأضحى المبارك، مع تصميم همسة العود.',
    },
    role: {
      en: 'Senior Graphic Designer',
      ar: 'مصمم جرافيك أول',
    },
    deliverables: {
      en: 'Two 90×140 cm Seasonal Posters, Social Key Visual',
      ar: 'بوستران موسميان 90×140 سم، تصميم رئيسي للسوشيال ميديا',
    },
    markets: {
      en: 'Saudi Arabia',
      ar: 'المملكة العربية السعودية',
    },
    outcome: {
      en: 'Unified cultural heritage cues with iOud’s contemporary retail visual language.',
      ar: 'دمج الهوية الثقافية والتراثية مع أسلوب iOud التجاري المعاصر.',
    },
    cover: piece('ioud-print', '01', 'Saudi Founding Day 90×140 poster', 'بوستر يوم التأسيس السعودي 90×140'),
    pieces: [
      piece('ioud-print', '01', 'Saudi Founding Day poster — "Our Story"', 'بوستر يوم التأسيس — يوم بدينا'),
      piece('ioud-print', '02', 'Eid Al-Adha Mubarak 90×140 poster', 'بوستر تهنئة عيد الأضحى المبارك'),
      piece('ioud-print', '03', 'Hamsat Al Oud campaign post', 'تصميم حملة همسة العود'),
    ],
  },

  // 15. Build Event — Profile & Exhibition (2025)
  {
    slug: 'build-event',
    category: 'print',
    client: 'Build Event',
    year: '2025',
    title: {
      en: 'Company Profile, Exhibition Roll-Up & Client Showcase',
      ar: 'الملف التعريفي ورول أب المعارض وتصاميم المشاريع',
    },
    summary: {
      en: 'Corporate profile layout, 50×160 cm exhibition roll-up banner, and social client case posts covering projects for the Ministry of Foreign Affairs, Al Aliya Club, and Noon.',
      ar: 'تصميم الملف التعريفي لشركة بناء الحدث، رول أب المعارض، ومنشورات توثيق المشاريع لوزارة الخارجية ونادي العالية ونون.',
    },
    role: {
      en: 'Print & Social Designer',
      ar: 'مصمم مطبوعات وسوشيال ميديا',
    },
    deliverables: {
      en: 'Company Profile, Exhibition Roll-Up, 3 Client Showcase Posts',
      ar: 'ملف الشركة التعريفي، رول أب معارض، 3 تصاميم مشاريع',
    },
    markets: {
      en: 'Saudi Arabia',
      ar: 'المملكة العربية السعودية',
    },
    outcome: {
      en: 'Consistent B2B corporate credibility across print proposals, trade show stands, and LinkedIn/Instagram feeds.',
      ar: 'تقديم صورة مؤسسية موثوقة عبر ملفات التعريف ومنصات المعارض وحسابات التواصل.',
    },
    cover: piece('build-event', '02', 'Build Event exhibition roll-up banner', 'رول أب شركة بناء الحدث للمعارض'),
    pieces: [
      piece('build-event', '01', 'Build Event Company Profile spread', 'صفحة من الملف التعريفي لبناء الحدث'),
      piece('build-event', '02', 'Exhibition roll-up banner (50×160 cm)', 'بانر رول أب للمعارض'),
      piece('build-event', '03', 'Ministry of Foreign Affairs project post', 'منشور مشروع وزارة الخارجية'),
      piece('build-event', '04', 'Al Aliya Club project post', 'منشور مشروع نادي العالية'),
      piece('build-event', '05', 'Noon exhibition project post', 'منشور مشروع نون'),
    ],
  },

  // 16. AL RAWNAQ — Social Campaigns 2026 (Updated with Nov 2026 Bahrain & Camping!)
  {
    slug: 'al-rawnaq-social',
    category: 'social',
    client: 'AL RAWNAQ Perfumes',
    year: '2026',
    title: {
      en: '2026 Regional Product, Bahrain Expo & Camping Campaigns',
      ar: 'حملات السوشيال ميديا 2026 — البحرين وقطر والمواسم',
    },
    summary: {
      en: 'High-converting Arabic and English social campaigns for AL RAWNAQ across 2026 — featuring the Bahrain Jewellery Exhibition 50% offers (Nomas, Crystal, Luban), winter camping & Qatar Tayeb Al Hazm collections, product carousels, and event stories.',
      ar: 'حملات سوشيال ميديا لعام 2026 عبر دول الخليج — تشمل عروض معرض الجواهر العربية بالبحرين، مجموعة التخييم ومعرض طيب الحزم بقطر، كاروسيل المنتجات، وتغطيات الفعاليات.',
    },
    role: {
      en: 'Senior Social & Campaign Designer',
      ar: 'مصمم حملات سوشيال ميديا أول',
    },
    deliverables: {
      en: 'Feed Campaigns, Multi-Slide Carousels, Exhibition Banners, Story Packs',
      ar: 'منشورات رئيسية، كاروسيل منتجات، بانرات معارض، حزم ستوري',
    },
    markets: {
      en: 'Oman, Bahrain, Qatar & UAE',
      ar: 'عُمان، البحرين، قطر والإمارات',
    },
    outcome: {
      en: 'Maintained consistent luxury lighting and clear offer hierarchy across 12+ seasonal and regional activations.',
      ar: 'إبراز الفخامة البصرية ووضوح العروض الترويجية عبر أكثر من 12 حملة إقليمية وموسمية.',
    },
    cover: piece('al-rawnaq-social', '07', 'Bahrain special offer — Nomas 11 BHD perfume', 'عرض البحرين الخاص — عطر نوماس'),
    pieces: [
      piece('al-rawnaq-social', '07', 'Bahrain special offer — Nomas Perfume (11 BHD)', 'عرض البحرين الخاص — عطر نوماس'),
      piece('al-rawnaq-social', '08', 'Bahrain 50% off — Crystal Bakhoor campaign', 'حملة تخفيضات 50% بالبحرين — بخور كريستال'),
      piece('al-rawnaq-social', '09', 'Bahrain 50% off — Omani Luban incense', 'حملة تخفيضات 50% بالبحرين — اللبان العُماني'),
      piece('al-rawnaq-social', '10', 'Arabian Jewellery Exhibition Bahrain — 50% gift box', 'معرض الجواهر العربية بالبحرين — صندوق الهدايا'),
      piece('al-rawnaq-social', '11', 'Bahrain exhibition — Al Luban Al Jawhari collection', 'معرض البحرين — مجموعة اللبان الجوهري'),
      piece('al-rawnaq-social', '12', 'Qatar Tayeb Al Hazm Exhibition — 35% offer banner', 'بانر معرض طيب الحزم بقطر — خصم 35%'),
      piece('al-rawnaq-social', '01', 'Qashkha gift package carousel', 'كاروسيل باقة كشخة'),
      piece('al-rawnaq-social', '02', 'Mukhalat perfume carousel', 'كاروسيل عطور مخلط'),
      piece('al-rawnaq-social', '03', 'Tayeb Al Hazm exhibition key post', 'تصميم معرض طيب الحزم'),
      piece('al-rawnaq-social', '04', 'Equestrian Championship exhibition post', 'تصميم تغطية معرض الفروسية'),
      piece('al-rawnaq-social', '05', 'Kiara exhibition vertical story', 'ستوري معرض كيارا'),
      piece('al-rawnaq-social', '06', 'December holiday campaign story pack', 'حزمة ستوري حملة ديسمبر'),
    ],
  },

  // 17. Gloly (قلولي) — Social Campaigns 2026 (Updated with June-July 2026!)
  {
    slug: 'gloly-social',
    category: 'social',
    client: 'Gloly (قلولي)',
    year: '2026',
    title: {
      en: 'K-Beauty & Skincare Launch Campaigns (CREMORLAB · Amande)',
      ar: 'حملات إطلاق منتجات العناية الكورية والفرنسية (CREMORLAB وAmande)',
    },
    summary: {
      en: '2026 bilingual product launch campaigns for Saudi beauty retailer Gloly — showcasing Korean skincare brand CREMORLAB, Amande vanilla-almond body care, Beige BB Sun, and Cica Seven.',
      ar: 'حملات إطلاق 2026 ثنائية اللغة لعلامة «قلولي» السعودية — تشمل مجموعة CREMORLAB الكورية، منتجات Amande للجسم، واقي الشمس Beige، وCica Seven.',
    },
    role: {
      en: 'Social Media & Art Direction Designer',
      ar: 'مصمم سوشيال ميديا وتوجيه فني',
    },
    deliverables: {
      en: '10 Product Launch Key Visuals (CREMORLAB, Amande, Cica Seven, Beige)',
      ar: '10 تصاميم إطلاق منتجات (CREMORLAB، Amande، Cica Seven، Beige)',
    },
    markets: {
      en: 'Saudi Arabia',
      ar: 'المملكة العربية السعودية',
    },
    outcome: {
      en: 'Delivered a clean editorial feed grid pairing warm tactile photography with crisp Arabic & English product messaging.',
      ar: 'تقديم شبكة بصرية أنيقة تجمع بين التصوير الدافئ والرسائل التسويقية الواضحة بالعربية والإنجليزية.',
    },
    cover: piece('gloly-social', '06', 'CREMORLAB Miracle Cream — deep hydration campaign', 'حملة كريم الترطيب العميق من CREMORLAB'),
    pieces: [
      piece('gloly-social', '06', 'CREMORLAB T.E.N. Miracle Cream launch post', 'كريم الترطيب العميق من CREMORLAB'),
      piece('gloly-social', '07', 'CREMORLAB Cotton Peeling Gel launch post', 'جل التقشير القطني من CREMORLAB'),
      piece('gloly-social', '08', 'CREMORLAB O2 Hydra Bounce Ampoule post', 'أمبول الترطيب المكثف من CREMORLAB'),
      piece('gloly-social', '09', 'Amande Vanilla & Almond Body Yogurt post', 'يوغرت الجسم بالفانيلا واللوز من Amande'),
      piece('gloly-social', '10', 'Amande Vanilla & Almond Body Scrub post', 'مقشر الجسم بالفانيلا واللوز من Amande'),
      piece('gloly-social', '04', 'CREMORLAB Miracle Toner campaign', 'تونر الترطيب من CREMORLAB'),
      piece('gloly-social', '05', 'CREMORLAB Cleansing Balm campaign', 'بلسم التنظيف من CREMORLAB'),
      piece('gloly-social', '03', 'Amande Turkish Rose Body Mist post', 'معطر الجسم بالورد التركي من Amande'),
      piece('gloly-social', '01', 'Beige BB Tone-Up Sun SPF50+ post', 'كريم الحماية من الشمس Beige BB'),
      piece('gloly-social', '02', 'Cica Seven Sun Cream SPF50+ post', 'واقي الشمس Cica Seven SPF50+'),
    ],
  },
];
