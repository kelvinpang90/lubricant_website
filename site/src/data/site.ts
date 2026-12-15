// 公司信息 —— 客户 2026-09-28 指示：一律以官网 mcinterworldwide.com 为准。
// 每条都标了出处；官网上没有的（地址、营业时间）就不显示，不编。

export const SITE = {
  name: 'McInter World Wide',
  legalName: 'McInter International Sdn Bhd',           // 官网页脚
  established: '1979',                                   // 官网 About: "Established in 1979 in Illinois, United States"
  esterYears: '45',                                      // 官网 About: "over 45 years of expertise"
  partner: 'Calumet Specialty Products Partners, L.P.',  // 官网 About
  productBrand: 'TL Lubricants (TrusynLube)',            // 官网 About

  phone: '+605-548 8888',                                // 官网 Contact 页正文（页脚写成 +605-548 88888，多一位，按正文取）
  phoneHref: 'tel:+6055488888',
  email: 'info@mcinterworldwide.com',                    // 官网 Contact 页
  whatsapp: '60108001668',                               // 客户 2026-09-28 确认：010-800 1668（表单和询价都发到这里）


  tagline: {
    en: 'Empowering Engines, Elevating Efficiency — Unleashing the Power of Precision Lubrication.',
    zh: '为引擎赋能，让效率跃升——释放精密润滑的力量。',
  },
  // 官网 Contact 页原话，用来代替「营业时间」（官网没写固定时间）
  reachUs: {
    en: 'Reach out to us whenever and wherever you are, by phone or email.',
    zh: '无论何时何地，都可以通过电话或邮件联系我们。',
  },

  // 全部来自官网 About / Home
  stats: [
    { value: '1979', suffix: '', en: 'Founded in Illinois, USA', zh: '年创立于美国 Illinois' },
    { value: '45', suffix: '+', en: 'Years in synthetic ester technology', zh: '年合成酯技术经验' },
    { value: '7', suffix: '', en: 'Continents with strategic locations', zh: '大洲设有业务据点' },
    { value: '4', suffix: '', en: 'Product families under TL Lubricants', zh: '大产品类别' },
  ],
} as const;

export type BrandId = 'tl';

export const BRANDS: {
  id: BrandId;
  name: string;
  tagline: { en: string; zh: string };
  /** public/images/brand/ 下的文件名 */
  logo?: string;
  placeholder?: boolean;
}[] = [
  {
    id: 'tl',
    name: 'TL Lubricants',
    tagline: { en: 'Our own brand · TrusynLube', zh: '自有品牌 · TrusynLube' },
    logo: 'tl-lubricants.png',
  },
];

export const LANGS = ['en', 'zh'] as const;
export type Lang = (typeof LANGS)[number];
