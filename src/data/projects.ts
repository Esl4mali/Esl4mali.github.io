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
  // 1. AL RAWNAQ — Identity (2026)
  {
    slug: 'al-rawnaq-identity',
    category: 'identity',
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
    cover: piece('al-rawnaq-identity', 'cover-4x3', 'AL RAWNAQ Brand Guidelines 4:3 showcase', 'عرض دليل الهوية البصرية للرونق'),
    pieces: [
      piece('al-rawnaq-identity', '01', 'AL RAWNAQ Brand Guidelines system', 'نظام ودليل الهوية البصرية للرونق'),
      piece('al-rawnaq-identity', '02', 'Company Profile — "Essence Rooted in Oman"', 'الملف التعريفي للشركة — فخامة تبدأ من الأصل'),
      piece('al-rawnaq-identity', '03', 'Product Catalogue — UAE Edition', 'كتالوج المنتجات — نسخة الإمارات'),
      piece('al-rawnaq-identity', '04', 'Product Catalogue — Bahrain Edition', 'كتالوج المنتجات — نسخة البحرين'),
      piece('al-rawnaq-identity', '05', 'Al Arfaj All-Over Spray — fragrance notes guide', 'دليل عطر العرفج ومكوناته العطرية'),
      piece('al-rawnaq-identity', '06', 'Al Wajd Perfume — fragrance notes & bottle guide', 'دليل عطر وجد وتفاصيل النوتات العطرية'),
    ],
  },

  // 2. AL RAWNAQ — Packaging (2026, Featured)
  {
    slug: 'al-rawnaq-packaging',
    category: 'packaging',
    featured: true,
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
    cover: piece('al-rawnaq-packaging', 'cover-4x3', 'AL RAWNAQ Oud & Mist packaging showcase', 'عرض تغليف عطور ومعطرات الرونق'),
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
    cover: piece('thannah-packaging', 'cover-4x3', 'Thannah Saudi Coffee packaging showcase', 'عرض تغليف قهوة ثنة السعودية'),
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

  // 4. Qyam Consultations — Identity (2026, Featured + NEW)
  {
    slug: 'qyam-identity',
    category: 'identity',
    featured: true,
    client: 'Qyam Consultations',
    year: '2026',
    title: {
      en: 'Corporate Brand Identity System & Business Stationery',
      ar: 'نظام الهوية البصرية والتطبيقات المؤسسية — شركة أُطر القيم للاستشارات',
    },
    summary: {
      en: 'Comprehensive corporate identity architecture for Qyam Consultations — defining logomark structure, bilingual typography, navy-and-gold color hierarchy, angular backdrop systems, and bilingual business cards.',
      ar: 'بناء الهوية البصرية الكاملة لشركة أُطر القيم (قيَم للاستشارات) — يشمل الشعار الرئيسي ثنائي اللغة، لوحة الألوان الكحلية والذهبية، تصاميم الخلفيات الهندسية وبطاقات العمل، ونظام الخطوط المعتمدة.',
    },
    role: {
      en: 'Senior Brand Identity Designer',
      ar: 'مصمم الهوية البصرية الأول',
    },
    deliverables: {
      en: 'Brand Identity Manual, Logo System, Color & Typography Rules, Business Cards',
      ar: 'دليل الهوية البصرية، نظام الشعار، الألوان والخطوط، بطاقات العمل',
    },
    markets: {
      en: 'Oman & GCC Consulting Sector',
      ar: 'سلطنة عُمان وقطاع الاستشارات الخليجي',
    },
    outcome: {
      en: 'Positioned Qyam with an authoritative, executive visual system built for proposals, government tenders, and board presentations.',
      ar: 'منح شركة أُطر القيم حضوراً مؤسسياً رصيناً متكاملاً يدعم عروض المناقصات والتقارير الإدارية.',
    },
    cover: piece('qyam-identity', 'cover-4x3', 'Qyam Consultations identity showcase', 'عرض هوية شركة أُطر القيم للاستشارات'),
    pieces: [
      piece('qyam-identity', '01', 'Qyam Consultations Brand Identity manual cover', 'غلاف دليل الهوية البصرية — شركة أُطر القيم للاستشارات'),
      piece('qyam-identity', '02', 'Primary bilingual logomark lockup (Qyam Consultations)', 'الشعار الرئيسي ثنائي اللغة (قيَم للاستشارات)'),
      piece('qyam-identity', '03', 'Core practice areas banner — Health, Rehabilitation & Inclusion', 'لافتة المجالات الأساسية — الصحة · التأهيل · الدمج'),
      piece('qyam-identity', '04', 'Logo usage variations on light, navy & gold backgrounds', 'قواعد استخدام الشعار على الخلفيات الفاتحة والكحلية والذهبية'),
      piece('qyam-identity', '05', 'Primary & secondary brand color palette with HEX codes', 'نظام الألوان الرئيسية والثانوية وأكواد الألوان المعتمدة'),
      piece('qyam-identity', '06', 'Angular corner backdrop system & bilingual business cards', 'تصميم الخلفيات بالزوايا الهندسية وبطاقات العمل'),
      piece('qyam-identity', '07', 'Corporate typography hierarchy — Cairo, Changa & Sakkal Majalla', 'نظام الخطوط المؤسسية للمراسلات (Cairo وChanga وSakkal Majalla)'),
    ],
  },

  // 5. Eden — Identity (2025-2026)
  {
    slug: 'eden-identity',
    category: 'identity',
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
    cover: piece('eden-identity', 'cover-4x3', 'Eden Fragrances brand showcase', 'عرض هوية عطور إيدن'),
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
    cover: piece('eden-packaging', 'cover-4x3', 'Eden Spicy Rouge pyramid & scent card showcase', 'عرض تغليف وعلب عطور إيدن'),
    pieces: [
      piece('eden-packaging', '02', 'Spicy Rouge pyramid fragrance box', 'العلبة الهرمية لعطر Spicy Rouge'),
      piece('eden-packaging', '01', 'Hanging scent-notes card', 'بطاقة النوتات العطرية المعلقة'),
      piece('eden-packaging', '05', 'Royal Scent collector boxes', 'علب مجموعة Royal Scent الفاخرة'),
      piece('eden-packaging', '03', 'Store opening VIP invitation', 'بطاقة دعوة افتتاح البوتيك'),
      piece('eden-packaging', '04', 'Botanical pattern print application', 'تطبيق النقش النباتي على المطبوعات'),
    ],
  },

  // 7. Dida Underwear — Brand Identity & Packaging (2025-2026, Split & Expanded)
  {
    slug: 'dida-brand',
    category: 'identity',
    client: 'Dida Underwear',
    agency: 'Sard Studio',
    year: '2025–2026',
    title: {
      en: 'Lingerie Rebrand Guidelines, Stationery & Retail Carrier Bag',
      ar: 'إعادة تصميم هوية Dida — دليل العلامة والمطبوعات وحقيبة التسوق',
    },
    summary: {
      en: 'Complete brand re-architecture for Dida Underwear via Sard Studio — uniting the custom wordmark with an infinity detail, construction grid, usage guidelines, pastel-pink palette, business card face, and branded retail carrier bag.',
      ar: 'إعادة بناء كاملة لهوية علامة Dida بالتعاون مع سرد ستوديو — تشمل الشعار المدمج برمز اللانهاية، الشبكة الهندسية، قواعد الاستخدام والخطوط، لوحة الألوان الوردية، بطاقة العمل، وحقيبة التسوق.',
    },
    role: {
      en: 'Senior Brand Identity Designer (via Sard Studio)',
      ar: 'مصمم هوية أول (عبر سرد ستوديو)',
    },
    deliverables: {
      en: 'Brand Book, Wordmark Grid, Color & Typography Rules, Business Card, Carrier Bag',
      ar: 'دليل الهوية، شبكة الشعار، نظام الألوان والخطوط، بطاقة العمل، حقيبة التسوق',
    },
    markets: {
      en: 'Egypt & Regional Retail',
      ar: 'مصر وأسواق التجزئة الإقليمية',
    },
    outcome: {
      en: 'Delivered a modern feminine identity carried cleanly from garment tags and business cards to in-store packaging bags.',
      ar: 'هوية عصرية ناعمة متناسقة من ملصقات الملابس وبطاقات العمل وحتى حقائب المتجر.',
    },
    cover: piece('dida-brand', 'cover-4x3', 'Dida Underwear Brand Guidelines showcase', 'عرض دليل الهوية البصرية لعلامة Dida'),
    pieces: [
      piece('dida-brand', '01', 'Dida Brand Guidelines cover', 'غلاف دليل هوية Dida'),
      piece('dida-brand', '02', 'Primary wordmark & infinity emblem on charcoal', 'شعار Dida الرئيسي بتفاصيل رمز اللانهاية'),
      piece('dida-brand', '03', 'Typographic logomark construction grid', 'الشبكة الهندسية لبناء شعار Dida'),
      piece('dida-brand', '04', 'Clear space, scale & background usage rules', 'قواعد المساحة الآمنة والاستخدامات على الخلفيات'),
      piece('dida-brand', '05', 'Primary & display typography pairing', 'نظام الخطوط المعتمد للهوية'),
      piece('dida-brand', '06', 'Signature blush-pink & dark neutral color system', 'لوحة الألوان الوردية والمحايدة'),
      piece('dida-brand', '07', 'Brand business card front layout', 'الواجهة الأمامية لبطاقة العمل'),
      piece('dida-brand', '08', 'Dida cotton underwear navy retail bag', 'حقيبة التسوق الورقية لعلامة Dida'),
    ],
  },

  // 8. Future IT (FIT) — 2026 Corporate Profile (Split & Expanded)
  {
    slug: 'fit-profile',
    category: 'identity',
    client: 'Future IT (FIT)',
    agency: 'Sard Studio',
    year: '2026',
    title: {
      en: 'Smart Home & Automation 2026 Corporate Profile',
      ar: 'الملف التعريفي لعام 2026 — شركة Future IT للأنظمة الذكية',
    },
    summary: {
      en: 'Editorial layout and technical information architecture for Future IT (FIT) 2026 Company Profile via Sard Studio — presenting smart-home automation, enterprise ICT solutions, partner ecosystem, and delivered deployments.',
      ar: 'تصميم وتنسيق الملف التعريفي لعام 2026 لشركة Future IT (FIT) عبر سرد ستوديو — يستعرض حلول المنازل الذكية، البنية التحتية التقنية، الشراكات، وسجل المشاريع المنفذة.',
    },
    role: {
      en: 'Editorial & Corporate Profile Designer (via Sard Studio)',
      ar: 'مصمم تحرير وملفات تعريف الشركات (عبر سرد ستوديو)',
    },
    deliverables: {
      en: '2026 Company Profile Deck, Infographic Spreads, Service Architecture Layouts',
      ar: 'ملف الشركة التعريفي 2026، صفحات الخدمات، عروض الأنظمة الذكية',
    },
    markets: {
      en: 'Saudi Arabia & Gulf Tech Sector',
      ar: 'السعودية وقطاع التقنية الخليجي',
    },
    outcome: {
      en: 'Transformed technical smart-building offerings into a crisp, client-ready sales and partnership deck.',
      ar: 'تحويل الخدمات التقنية والأنظمة الذكية إلى عرض تقديمي واضح جاهز للمبيعات والشراكات.',
    },
    cover: piece('fit-profile', 'cover-4x3', 'Future IT 2026 Company Profile showcase', 'عرض الملف التعريفي لشركة Future IT 2026'),
    pieces: [
      piece('fit-profile', '01', 'Future IT (FIT) 2026 Company Profile cover', 'غلاف الملف التعريفي لشركة Future IT 2026'),
      piece('fit-profile', '02', 'About Us, Vision & Mission spread', 'صفحة من نحن والرؤية والرسالة'),
      piece('fit-profile', '03', 'Smart Home & Automation services overview', 'صفحة خدمات الأتمتة والمنازل الذكية'),
      piece('fit-profile', '04', 'Business Solutions — Building Management Systems (BMS) & A/V', 'حلول الأعمال — أنظمة إدارة المباني (BMS) والصوتيات والمرئيات'),
      piece('fit-profile', '05', 'Light Current Systems & Smart Building Infrastructure', 'أنظمة التيار الخفيف والبنية التحتية للمباني الذكية'),
      piece('fit-profile', '06', 'Residential Solutions — Smart Home, Landscape & Motors', 'الحلول السكنية — المنازل الذكية واللاندسكيب والمحركات'),
      piece('fit-profile', '07', 'Business Strategy — Distribution (IR & OR) & Operators', 'استراتيجية الأعمال — التوزيع وشبكة المشغّلين'),
    ],
  },

  // 9. Elora Skincare — Packaging & Product Catalogue (2026, NEW)
  {
    slug: 'elora-skincare',
    category: 'packaging',
    client: 'Elora Skincare',
    year: '2026',
    title: {
      en: '2025–2026 Skincare Packaging, Web Banner & Product Catalogue',
      ar: 'تغليف منتجات Elora وكتالوج العناية بالبشرة ولافتة المتجر',
    },
    summary: {
      en: 'Clean botanical skincare brand presentation for Elora — pairing amber-glass jar 3D product mockups and an editorial storefront hero banner with a multi-spread 2025 skincare & facial mask product catalogue.',
      ar: 'تصميم عرض متكامل لعلامة Elora للعناية بالبشرة — يجمع بين نموذج العبوة الزجاجية العنبرية، بانر المتجر الإلكتروني، وصفحات كتالوج 2025 لمنتجات العناية والأقنعة العلاجية.',
    },
    role: {
      en: 'Packaging & Catalogue Designer',
      ar: 'مصمم التغليف والكتالوج',
    },
    deliverables: {
      en: 'Amber Jar Label Mockup, Storefront Web Banner, Product Catalogue Spreads',
      ar: 'تغليف ونموذج العبوة، بانر المتجر الإلكتروني، صفحات كتالوج المنتجات',
    },
    markets: {
      en: 'GCC Skincare & Pharmacy Retail',
      ar: 'أسواق التجميل والصيدليات بالخليج',
    },
    outcome: {
      en: 'Unified Elora’s hero treatment jars and mask lines under one cohesive editorial beauty catalogue.',
      ar: 'توحيد عرض مستحضرات Elora وخطوط الأقنعة ضمن كتالوج تجميلي أنيق ومتناسق.',
    },
    cover: piece('elora-skincare', 'cover-4x3', 'Elora Skincare amber jar & catalogue showcase', 'عرض عبوة وكتالوج منتجات Elora للعناية بالبشرة'),
    pieces: [
      piece('elora-skincare', '01', 'Elora Nutella Mask amber jar packaging mockup', 'نموذج تغليف العبوة العنبرية لقناع Elora'),
      piece('elora-skincare', '02', 'E-commerce hero collection web banner', 'بانر المتجر الإلكتروني لمجموعة Elora'),
      piece('elora-skincare', '03', 'Elora 2025 Product Catalogue cover', 'غلاف كتالوج منتجات Elora 2025'),
      piece('elora-skincare', '04', 'Catalogue — Acne Treat, ZinklOra, Brightly & Pistachio masks', 'كتالوج الأقنعة — Acne Treat وZinklOra وBrightly وPistachio'),
      piece('elora-skincare', '05', 'Catalogue — Nutella Mask, Deeptox, Vampire & Scruppino range', 'كتالوج العناية — Nutella Mask وDeeptox وVampire وScruppino'),
      piece('elora-skincare', '06', 'Catalogue — Rosepop, Hydrêva, Cleanser & Gommage skincare line', 'كتالوج البشرة — Rosepop وHydrêva وCleanser وGommage'),
    ],
  },

  // 7. O’SO — Packaging (2025)
  {
    slug: 'oso-packaging',
    category: 'packaging',
    client: 'O’SO (أوسو)',
    year: '2025',
    title: {
      en: '6-SKU Home Care, Kids, Car & Sleep Packaging Line',
      ar: 'خط تغليف من 6 منتجات للعناية المنزلية والأطفال والسيارات',
    },
    summary: {
      en: 'Saudi-made bilingual retail packaging range for O’SO — covering 2.5kg lavender washing powder tubs, 50ml Kids Galaxy fresheners (Passion, Adventure, Radiance), CarCare Confident spray, and Peaceful Night relaxation mist.',
      ar: 'منظومة تغليف ثنائية اللغة لعلامة أوسو (صناعة سعودية) — تشمل عبوة مسحوق الغسيل باللافندر 2.5 كجم، معطرات الأطفال 50 مل، معطر السيارات CarCare، وبخاخ الاسترخاء الليلي.',
    },
    role: {
      en: 'Packaging Designer (Arabic & English)',
      ar: 'مصمم تغليف (عربي وإنجليزي)',
    },
    deliverables: {
      en: '2.5kg Tub Artwork, 50ml Spray & Freshener Labels, Bilingual Regulatory Layouts',
      ar: 'تصميم عبوة المسحوق 2.5 كجم، ملصقات البخاخات والمعطرات 50 مل، تنسيق البيانات',
    },
    markets: {
      en: 'Saudi Arabia & GCC Retail',
      ar: 'المملكة العربية السعودية وأسواق الخليج',
    },
    outcome: {
      en: 'Harmonized six color-coded home, kids, and auto SKUs under one unmistakable Saudi Made brand family.',
      ar: 'توحيد ستة منتجات منزلية وللأطفال والسيارات بتصنيف لوني واضح جاهز للتصنيع.',
    },
    cover: piece('oso-packaging', 'cover-4x3', 'O’SO 6-SKU home & auto packaging showcase', 'عرض خط تغليف أوسو للمنتجات المنزلية والعناية'),
    pieces: [
      piece('oso-packaging', '01', 'O’SO 2.5kg lavender washing powder tub', 'عبوة مسحوق غسيل أوسو باللافندر 2.5 كجم'),
      piece('oso-packaging', '02', 'O’SO Kids Passion 50ml mist', 'معطر الأطفال Kids Passion 50 مل'),
      piece('oso-packaging', '03', 'O’SO CarCare Confident 50ml spray', 'معطر السيارات CarCare 50 مل'),
      piece('oso-packaging', '04', 'O’SO Peaceful Night relaxation mist', 'بخاخ الاسترخاء والنوم 50 مل'),
      piece('oso-packaging', '05', 'O’SO Kids Adventure 50ml mist', 'معطر الأطفال Kids Adventure 50 مل'),
      piece('oso-packaging', '06', 'O’SO Kids Radiance 50ml mist', 'معطر الأطفال Kids Radiance 50 مل'),
    ],
  },

  // 8. Hoito Kozmetik — Packaging (2025, Split from OSO)
  {
    slug: 'hoito-packaging',
    category: 'packaging',
    client: 'Hoito Kozmetik',
    year: '2025',
    title: {
      en: 'SuperFood Scalp Care & Vitamin C Cleanser Packaging',
      ar: 'تغليف مستحضرات Hoito SuperFood للعناية بفروة الرأس والوجه',
    },
    summary: {
      en: 'Clean clinical packaging system crafted for Istanbul-based brand Hoito Kozmetik — uniting PETA-approved cruelty-free typography, botanical sage color coding, QR verification, and multilingual compliance across folding cartons and amber dropper labels.',
      ar: 'منظومة تغليف تجميلي نظيف لعلامة Hoito Kozmetik (إسطنبول) — تجمع بين الخطوط الطبية الواضحة، الهوية اللونية النباتية، شارة PETA المعتمدة، وبيانات المكونات عبر العلب الكرتونية وعبوات القطارة العنبرية.',
    },
    role: {
      en: 'Packaging Designer',
      ar: 'مصمم تغليف',
    },
    deliverables: {
      en: 'Folding Cartons (200ml), Amber Dropper Bottle Label (50ml), Compliance & QR Layout',
      ar: 'علب كرتونية (200 مل)، ملصق زجاجة القطارة (50 مل)، تنسيق البيانات ورمز QR',
    },
    markets: {
      en: 'Turkey (Istanbul) & Regional Pharmacy Retail',
      ar: 'تركيا (إسطنبول) وأسواق التجزئة والصيدليات',
    },
    outcome: {
      en: 'Delivered a crisp apothecary shelf identity balancing botanical warmth with clinical ingredient clarity.',
      ar: 'تقديم هوية صيدلانية نباتية متوازنة تجمع بين النقاء الطبيعي ووضوح المكونات الفعالة.',
    },
    cover: piece('hoito-packaging', 'cover-4x3', 'Hoito Kozmetik SuperFood packaging showcase', 'عرض تغليف مستحضرات Hoito Kozmetik'),
    pieces: [
      piece('hoito-packaging', '01', 'Hoito SuperFood Scalp & Hair Care Toner 200ml carton', 'علبة تونر Hoito SuperFood للعناية بفروة الرأس 200 مل'),
      piece('hoito-packaging', '02', 'Hoito Scalp Restore & Anti-Hair Loss Oil 50ml bottle', 'زجاجة زيت Hoito المقاوم لتساقط الشعر 50 مل'),
      piece('hoito-packaging', '03', 'Hoito Oil-Based Face Cleanser (Vitamin C & 4C Cica) 200ml carton', 'علبة الغسول الزيتي للوجه بفيتامين C وCica من Hoito'),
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
    cover: piece('gloly-packaging', 'cover-4x3', 'Gloly beauty packaging showcase', 'عرض تغليف مستحضرات قلولي'),
    pieces: [
      piece('gloly-packaging', '01', 'Amande Turkish Rose Body Mist', 'معطر الجسم Amande بالورد التركي'),
      piece('gloly-packaging', '02', 'Amande Satin Oud Shower Gel', 'جل استحمام Amande برائحة العود الساتان'),
      piece('gloly-packaging', '04', 'Amande Lily of the Valley Shower Gel', 'جل استحمام Amande بزنبق الوادي'),
      piece('gloly-packaging', '03', 'Studio17 Eye Makeup Brush Set box', 'علبة طقم فرش العيون Studio17'),
      piece('gloly-packaging', '05', 'Bellyes maternal care brand logo', 'شعار علامة Bellyes للعناية بالأمومة'),
    ],
  },

  // 12. Hala Olive Oil — Packaging & Web Banners (2025, Split & Expanded)
  {
    slug: 'hala-olive',
    category: 'packaging',
    client: 'Hala Olive Oil',
    agency: 'Sard Studio',
    year: '2025',
    title: {
      en: 'Extra Virgin Olive Oil Tins, Web Banners & Brand Proposal',
      ar: 'عبوات زيت زيتون هلا المعدنية وبانرات المتجر وملف العرض',
    },
    summary: {
      en: 'Export-grade 3L and 10L olive oil metal tins via Sard Studio featuring olive-branch botanical illustrations and multilingual compliance panels, expanded with e-commerce promotional banners and visual identity proposal boards.',
      ar: 'تصميم عبوات صفيح زيت الزيتون البكر الممتاز سعة 3 و10 لتر بالتعاون مع سرد ستوديو، متكاملة مع لوحات البيانات الغذائية ثنائية اللغة وبانرات المتجر الإلكتروني وملف مقترح الهوية.',
    },
    role: {
      en: 'Senior Packaging Designer (via Sard Studio)',
      ar: 'مصمم تغليف أول (عبر سرد ستوديو)',
    },
    deliverables: {
      en: '3L & 10L Metal Tin Artwork, Nutrition Panels, Web Banners, Brand Proposal',
      ar: 'عبوات صفيح 3 و10 لتر، لوحات البيانات الغذائية، بانرات ويب، ملف مقترح الهوية',
    },
    markets: {
      en: 'Mediterranean & GCC Export',
      ar: 'التصدير والأسواق الإقليمية',
    },
    outcome: {
      en: 'Positioned Hala Olive Oil as a heritage gourmet staple with high shelf and digital storefront impact.',
      ar: 'تقديم زيت زيتون هلا بمظهر تراثي فاخر يحقق حضوراً قوياً على أرفف التجزئة والمتاجر الإلكترونية.',
    },
    cover: piece('hala-olive', 'cover-4x3', 'Hala Extra Virgin Olive Oil 3L & 10L tins', 'عرض عبوات زيت زيتون هلا البكر 3 و10 لتر'),
    pieces: [
      piece('hala-olive', '01', 'Hala Extra Virgin Olive Oil 3L retail tin', 'عبوة زيت زيتون هلا البكر 3 لتر'),
      piece('hala-olive', '02', 'Hala Olive Oil 10L foodservice tin', 'عبوة زيت زيتون هلا 10 لتر'),
      piece('hala-olive', '03', '3L tin back panel & nutrition details', 'الوجه الخلفي لعبوة الـ 3 لتر والبيانات الغذائية'),
      piece('hala-olive', '04', 'Hala Olive signature promotional banner', 'بانر الحملة الترويجية الرئيسي لزيت هلا'),
      piece('hala-olive', '05', 'Storefront campaign banner — harvest edition', 'بانر المتجر الإلكتروني — إصدار الحصاد'),
      piece('hala-olive', '06', 'Storefront campaign banner — culinary range', 'بانر المتجر الإلكتروني — الاستخدام اليومي'),
      piece('hala-olive', '07', 'Proposal 1 — 1 Liter Extra Virgin Olive Oil bottle & label', 'المقترح الأول — زجاجة وملصق زيت الزيتون 1 لتر'),
      piece('hala-olive', '08', 'Proposal 1 — 3 Liters Extra Virgin Olive Oil jug & label', 'المقترح الأول — عبوة وملصق زيت الزيتون 3 لتر'),
    ],
  },

  // 13. Le Sultana — Luxury Cosmetics Identity & Boutique (2025-2026, Split & Sliced)
  {
    slug: 'le-sultana',
    category: 'packaging',
    client: 'Le Sultana',
    agency: 'Sard Studio',
    year: '2025–2026',
    title: {
      en: 'Luxury Cosmetics Monogram, Boutique Display & Packaging Suite',
      ar: 'هوية ومونوغرام وتغليف مستحضرات Le Sultana وتصميم البوتيك',
    },
    summary: {
      en: 'High-luxury cosmetics brand presentation for Le Sultana via Sard Studio — uniting a custom crowned S monogram, deep midnight-navy and gold system, illuminated retail boutique counter, perfume bottle box, skincare jars, and lipstick tube packaging.',
      ar: 'نظام بصري فاخر لعلامة مستحضرات Le Sultana بالتعاون مع سرد ستوديو — يجمع بين الشعار والمونوغرام المتوّج، منصة عرض البوتيك المضيئة، علبة العطر الفاخرة، عبوات العناية، وأحمر الشفاه.',
    },
    role: {
      en: 'Brand & Luxury Packaging Designer (via Sard Studio)',
      ar: 'مصمم الهوية والتغليف الفاخر (عبر سرد ستوديو)',
    },
    deliverables: {
      en: 'Wordmark & Monogram, Pattern System, Boutique Counter Mockup, Fragrance & Lipstick Packaging',
      ar: 'الشعار والمونوغرام، النمط، تصور منصة البوتيك، تغليف العطور وأحمر الشفاه',
    },
    markets: {
      en: 'Gulf & Regional Luxury Beauty',
      ar: 'سوق التجميل الفاخر بالخليج والمنطقة',
    },
    outcome: {
      en: 'Created an opulent cohesive identity spanning retail architecture and tactile gold-trimmed cosmetic packaging.',
      ar: 'بناء هوية فاخرة متكاملة تمتد من تصميم منصة العرض الداخلية إلى أدق تفاصيل التغليف.',
    },
    cover: piece('le-sultana', 'cover-4x3', 'Le Sultana wordmark, crown monogram & pattern', 'شعار ومونوغرام ونمط Le Sultana'),
    pieces: [
      piece('le-sultana', '01', 'Primary serif wordmark, crown S monogram & pattern', 'الشعار الرئيسي والمونوغرام المتوّج ونمط العلامة'),
      piece('le-sultana', '02', 'Illuminated boutique retail display counter', 'تصور منصة عرض البوتيك المضيئة'),
      piece('le-sultana', '03', 'Pouch, serum, rigid perfume coffret & gold lipstick packaging', 'حقيبة السيروم وعلبة العطر الفاخرة وأحمر الشفاه'),
    ],
  },

  // 14. B.Sence — Cosmeceutical Vial Labels, Pre-Peel & Roll-Up (2025-2026, NEW)
  {
    slug: 'bsence-print',
    category: 'print',
    client: 'B.Sence Cosmeceuticals',
    year: '2025–2026',
    title: {
      en: 'Clinic Roll-Up Stand, Pre-Peel Sleeve & Clinical Ampoule Labels',
      ar: 'رول أب العيادات وعبوة Pre-Peel وملصقات أمبولات B.Sence الطبية',
    },
    summary: {
      en: 'Print and pharmaceutical cosmetic packaging production for B.Sence — covering a botanical clinic roll-up display stand mockup and print file, dual 35ml Pre-Peel packaging variants, and eight sterile 10ml treatment ampoule labels.',
      ar: 'تصميم وتنفيذ مطبوعات وملصقات علامة B.Sence للتجميل الطبي — يشمل رول أب العيادات وتطبيقه، نسختي تغليف Pre-Peel سعة 35 مل، وسلسلة من 8 ملصقات أمبولات علاجية معقمة.',
    },
    role: {
      en: 'Packaging & Prepress Production Designer',
      ar: 'مصمم تغليف وإنتاج مطبوعات',
    },
    deliverables: {
      en: 'Roll-Up Stand (85×200 cm), Pre-Peel 35ml Labels, 8 Sterile 10ml Ampoule Labels',
      ar: 'رول أب المعارض والعيادات، تغليف Pre-Peel، سلسلة 8 ملصقات أمبولات',
    },
    markets: {
      en: 'Dermatology Clinics & Regional Aesthetics',
      ar: 'عيادات التجميل والجلدية الإقليمية',
    },
    outcome: {
      en: 'Engineered micro-typography compliance specs across 8 clinical SKUs paired with clean clinic exhibition signage.',
      ar: 'ضبط الخطوط الدقيقة والبيانات الطبية عبر 8 منتجات مع توحيد حضور المعارض والعيادات.',
    },
    cover: piece('bsence-print', 'cover-4x3', 'B.Sence exhibition roll-up display stand', 'عرض رول أب عيادات ومعارض B.Sence'),
    pieces: [
      piece('bsence-print', '01', 'Clinic & exhibition roll-up display stand mockup', 'نموذج عرض رول أب معارض وعيادات B.Sence'),
      piece('bsence-print', '02', 'Final prepress roll-up banner print layout', 'التصميم النهائي للطباعة — رول أب B.Sence'),
      piece('bsence-print', '03', 'Pre-Peel 35ml Rough & Sensitive skin label variants', 'نسختا تغليف Pre-Peel سعة 35 مل للبشرة'),
      piece('bsence-print', '04', 'Sterile 10ml vial labels — Scar+, Skin Booster, Glutax & Eye Contour', 'ملصقات أمبولات 10 مل — Scar وSkin Booster وGlutax وEye Contour'),
      piece('bsence-print', '05', 'Sterile 10ml vial labels — Duta, Stem Cells, DMAE & Lip Rose', 'ملصقات أمبولات 10 مل — Duta وStem Cells وDMAE وLip Rose'),
    ],
  },

  // 15. iOud — Packaging, Print & Regional Campaigns (2025, Unified)
  {
    slug: 'ioud-brand',
    category: 'print',
    client: 'Intelligent Oud Co. (iOud)',
    year: '2025',
    title: {
      en: 'Smart Oud Packaging Specs, Seasonal Posters & Bahrain Campaigns',
      ar: 'مواصفات تغليف العود الذكي والبوسترات الموسمية وحملات البحرين',
    },
    summary: {
      en: 'Selected 2025 brand execution from six years as Senior Graphic Designer at Intelligent Oud Co. — uniting iOud Rosha box specs, A3 corporate desk calendar, 90×140 cm Founding Day & Eid Al-Adha posters, and Bahrain store campaign visuals.',
      ar: 'مجموعة مختارة من أعمال 2025 خلال مسيرة ست سنوات في شركة العود الذكي — تشمل لوحة مواصفات وتغليف iOud Rosha، تقويم المكتب السنوي A3، بوسترات يوم التأسيس وعيد الأضحى 90×140 سم، وحملات البحرين.',
    },
    role: {
      en: 'Senior Graphic Designer',
      ar: 'مصمم جرافيك أول',
    },
    deliverables: {
      en: 'Packaging Spec Sheet, A3 Desk Calendar, 90×140 cm Posters, Bahrain Campaign Posts',
      ar: 'ورقة مواصفات التغليف، تقويم A3، بوسترات 90×140 سم، تصاميم حملات البحرين',
    },
    markets: {
      en: 'Saudi Arabia, Bahrain & International',
      ar: 'السعودية، البحرين والأسواق الدولية',
    },
    outcome: {
      en: 'Bridged factory prepress documentation, retail signage, and GCC seasonal launches under one cohesive system.',
      ar: 'ربط مواصفات التصنيع المطبعي مع لافتات المتاجر والحملات الموسمية في دول الخليج.',
    },
    cover: piece('ioud-brand', 'cover-4x3', 'Intelligent Oud packaging, calendar & campaign showcase', 'عرض تغليف وتقويم وحملات شركة العود الذكي'),
    pieces: [
      piece('ioud-brand', '01', 'iOud Rosha 16-stick box & dimensional spec sheet', 'مواصفات وتغليف علبة iOud Rosha'),
      piece('ioud-brand', '02', 'iOud 2025 A3 corporate desk calendar', 'تقويم المكتب السنوي A3 لعام 2025'),
      piece('ioud-brand', '03', 'iOud winter seasonal campaign poster', 'بوستر حملة الشتاء للعود الذكي'),
      piece('ioud-brand', '04', 'Saudi Founding Day 90×140 cm poster — "Our Story"', 'بوستر يوم التأسيس السعودي 90×140 — يوم بدينا'),
      piece('ioud-brand', '05', 'Eid Al-Adha Mubarak 90×140 cm in-store poster', 'بوستر تهنئة عيد الأضحى المبارك 90×140'),
      piece('ioud-brand', '06', 'Hamsat Al Oud social campaign visual', 'تصميم حملة همسة العود'),
      piece('ioud-brand', '07', 'Bahrain expansion & travel campaign visual I', 'تصميم حملة iOud في البحرين — النسخة الأولى'),
      piece('ioud-brand', '08', 'Bahrain expansion & smart oud campaign visual II', 'تصميم حملة iOud في البحرين — النسخة الثانية'),
      piece('ioud-brand', '09', 'Eid Al-Adha 2025 celebratory campaign artwork', 'تصميم تهنئة وحملة عيد الأضحى 2025'),
    ],
  },

  // 16. AL RAWNAQ — Print & GCC Campaigns (2026)
  {
    slug: 'al-rawnaq-print',
    category: 'print',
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
    cover: piece('al-rawnaq-print', 'cover-4x3', 'AL RAWNAQ Muscat & GCC outdoor campaigns', 'عرض حملات المطبوعات للرونق بالخليج'),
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
    cover: piece('myrath-agency', 'cover-4x3', 'MasHub Holding 3D exhibition booths showcase', 'عرض أجنحة معارض شركة MasHub Holding'),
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
    cover: piece('eden-print', 'cover-4x3', 'Eden Fragrances large-format boutique print', 'عرض مطبوعات وواجهات متاجر إيدن'),
    pieces: [
      piece('eden-print', '01', 'XO Elixir large-format poster (550×110 cm)', 'بوستر XO Elixir الكبير (550×110 سم)'),
      piece('eden-print', '02', 'Scarlet Flame vertical mall banner (100×241 cm)', 'بانر Scarlet Flame الطولي (100×241 سم)'),
      piece('eden-print', '03', 'XO Elixir boutique storefront fascia banner', 'لافتة واجهة متجر XO Elixir'),
    ],
  },

  // 19. Build Event — Profile & Exhibition (2025)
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
    cover: piece('build-event', 'cover-4x3', 'Build Event roll-up & exhibition cases', 'عرض رول أب ومشاريع شركة بناء الحدث'),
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
    cover: piece('al-rawnaq-social', 'cover-4x3', 'AL RAWNAQ Bahrain & GCC social campaigns', 'عرض حملات السوشيال ميديا للرونق'),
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
    cover: piece('gloly-social', 'cover-4x3', 'Gloly K-Beauty & Skincare launch grid', 'عرض حملات إطلاق قلولي للبشرة'),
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

  // 22. Gloly — Luckin Smile & Lole's Campaigns (2026, NEW)
  {
    slug: 'luckin-loles-social',
    category: 'social',
    client: "Gloly — Luckin Smile & Lole's",
    year: '2026',
    title: {
      en: "Luckin Smile Oral Care & Lole's Botanical Bath Launches",
      ar: 'حملات سوشيال ميديا 2026 — العناية بالفم Luckin Smile وأملاح Lole’s',
    },
    summary: {
      en: "April 2026 Arabic and English product launch visuals created for Gloly’s oral and spa body-care ranges — highlighting Luckin Smile charcoal strips and fruit-mint toothpastes alongside Lole’s eucalyptus, lavender, and oat bath salts.",
      ar: 'حملات إطلاق أبريل 2026 ثنائية اللغة لعلامة قلولي — تغطي شرائط الفحم ومعاجين الأسنان بنكهات جوز الهند والمانجو والنعناع من Luckin Smile، وأملاح الاستحمام الطبيعية بالكافور واللافندر والشوفان من Lole’s.',
    },
    role: {
      en: 'Senior Social & Campaign Designer',
      ar: 'مصمم حملات سوشيال ميديا أول',
    },
    deliverables: {
      en: "7 Product Key Visuals (4 Oral Care SKUs, 3 Botanical Bath Care SKUs)",
      ar: '7 تصاميم منتجات (4 للعناية بالفم و3 للعناية بالاستحمام)',
    },
    markets: {
      en: 'Saudi Arabia',
      ar: 'المملكة العربية السعودية',
    },
    outcome: {
      en: 'Built a fresh flavor-coded grid connecting crisp product cut-outs with ingredient cues and clear retail callouts.',
      ar: 'تقديم سلسلة بصرية مشرقة تميز كل نكهة ومكون طبيعي بوضوح عبر شبكة متناسقة.',
    },
    cover: piece('luckin-loles-social', 'cover-4x3', "Luckin Smile & Lole's campaign showcase", "عرض حملات Luckin Smile وLole's"),
    pieces: [
      piece('luckin-loles-social', '01', 'Luckin Smile Charcoal Teeth Whitening Strips', 'شرائط تبييض الأسنان بالفحم من Luckin Smile'),
      piece('luckin-loles-social', '02', 'Luckin Smile Coconut Toothpaste launch post', 'معجون الأسنان بجوز الهند من Luckin Smile'),
      piece('luckin-loles-social', '03', 'Luckin Smile Mango Toothpaste launch post', 'معجون الأسنان بالمانجو من Luckin Smile'),
      piece('luckin-loles-social', '04', 'Luckin Smile Mint Freshness Toothpaste post', 'معجون الأسنان بالنعناع المنعش من Luckin Smile'),
      piece('luckin-loles-social', '05', "Lole's Magnesium Bath Flakes — Eucalyptus", 'رقائق المغنيسيوم باليوكالبتوس من Lole’s'),
      piece('luckin-loles-social', '06', "Lole's Soothing Bath Salts — Lavender", 'أملاح الاستحمام المهدئة باللافندر من Lole’s'),
      piece('luckin-loles-social', '07', "Lole's Nourishing Oat Care Bath launch", 'مستحضر الاستحمام المغذي بالشوفان من Lole’s'),
    ],
  },

  // 23. Bebble Baby Care — Social Campaigns (2025, NEW)
  {
    slug: 'bebble-social',
    category: 'social',
    client: 'Bebble Baby Care',
    year: '2025',
    title: {
      en: 'Baby Skincare & Tear-Free Bath Social Campaigns',
      ar: 'حملات السوشيال ميديا لعلامة Bebble للعناية بالطفل',
    },
    summary: {
      en: 'Warm, reassuring Arabic social campaign series crafted for European baby-care brand Bebble — featuring tear-free shampoo, soothing bath rituals, newborn skincare carousels, and clean ingredient education slides.',
      ar: 'سلسلة حملات سوشيال ميديا دافئة لعلامة Bebble الأوروبية للعناية بالرضع والأطفال — تشمل منشورات الشامبو بدون دموع، روتين الاستحمام، وكاروسيل تعليمي حول العناية ببشرة الطفل.',
    },
    role: {
      en: 'Social Media & Campaign Designer',
      ar: 'مصمم حملات سوشيال ميديا',
    },
    deliverables: {
      en: 'Launch Key Visuals, Instagram Feature Posts, 3-Slide Educational Carousel',
      ar: 'منشورات الإطلاق الرئيسية، تصاميم إنستغرام، كاروسيل تعليمي ثلاثي الشرائح',
    },
    markets: {
      en: 'Regional Family & Pharmacy Market',
      ar: 'الأسواق العربية وقطاع الأمومة والصيدليات',
    },
    outcome: {
      en: 'Established a cohesive pastel-blue mother-and-baby aesthetic balancing lifestyle warmth with product legibility.',
      ar: 'بناء هوية سوشيال ميديا باستيل متناسقة توازن بين دفء الأمومة ووضوح المنتج والمزايا.',
    },
    cover: piece('bebble-social', 'cover-4x3', 'Bebble Baby Care social campaign showcase', 'عرض حملات السوشيال ميديا لعلامة Bebble'),
    pieces: [
      piece('bebble-social', '01', 'Bebble Tear-Free Baby Shampoo campaign', 'شامبو الأطفال بدون دموع من Bebble'),
      piece('bebble-social', '02', '"Gentle Baths, Happy Baby" — Shampoo & Body Wash', 'منشور «استحمام لطيف وطفل سعيد» — غسول وشامبو الأطفال'),
      piece('bebble-social', '03', 'Bebble Facial Cream — soft & protected baby skin', 'كريم الوجه من Bebble — بشرة ناعمة ومحمية'),
      piece('bebble-social', '04', '"Cherish every moment" — Mother & baby visual I', 'منشور «اهتمي بكل لحظة مع طفلك» — النسخة الأولى'),
      piece('bebble-social', '05', '"Cherish every moment" — Mother & baby visual II', 'منشور «اهتمي بكل لحظة مع طفلك» — النسخة الثانية'),
      piece('bebble-social', '06', 'Bebble Cream Soap — gentle care in every touch', 'صابون الكريم من Bebble — نعومة في كل لمسة لبشرة طفلك'),
      piece('bebble-social', '07', 'Carousel 01 — "A day with your baby is full of love"', 'كاروسيل 01 — «يوم مليء بالحب مع طفلك»'),
      piece('bebble-social', '08', 'Carousel 02 — "Gentle on baby’s eyes" bath routine', 'كاروسيل 02 — «لطيف على عيني طفلك»'),
      piece('bebble-social', '09', 'Carousel 03 — "Lavender extract for calm nights"', 'كاروسيل 03 — «خلاصة اللافندر لليالٍ هادئة»'),
    ],
  },
];
