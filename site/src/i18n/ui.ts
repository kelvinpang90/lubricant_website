import type { Lang } from '../data/site';

export const UI = {
  // 导航与通用
  nav: { home: ['Home', '首页'], about: ['About Us', '关于我们'], products: ['Products', '产品中心'], dealer: ['Become a Dealer', '成为经销商'], contact: ['Contact', '联系我们'] },
  solutionsFor: ['Solutions for:', '解决方案：'],
  getQuote: ['Get a Quote', '索取报价'],
  requestQuote: ['Request quote', '询价'],
  viewCatalogue: ['View full catalogue', '查看完整产品目录'],
  exploreProducts: ['Explore products', '浏览产品'],
  becomeDealer: ['Become a dealer', '成为经销商'],
  applyNow: ['Apply now', '立即申请'],
  formApply: ['Apply via WhatsApp', '通过 WhatsApp 申请'],
  learnMore: ['Learn more', '了解更多'],
  talkExpert: ['Talk to an expert', '咨询技术顾问'],
  whatsappUs: ['WhatsApp us', 'WhatsApp 联系'],
  backToProducts: ['Back to all products', '返回产品列表'],
  home: ['Home', '首页'],

  // 首页
  heroKicker: ['Engine oils · Additives · Greases', '引擎机油 · 添加剂 · 润滑脂'],
  heroTitle1: ['Engineered to perform.', '为性能而生，'],
  heroTitle2: ['Proven to protect.', '为保护而证。'],
  heroText: [
    'McInter World Wide manufactures and supplies high-performance lubricants to workshops, fleets and industry — and the know-how to use them right.',
    'McInter World Wide 为车行、车队与工业客户生产并供应高性能润滑油，并提供正确使用的专业建议。',
  ],
  finderTitle: ['Product Finder', '产品查找器'],
  finderTabs: [['By application', 'By machine / vehicle', 'By specification'], ['按应用场景', '按机械／车辆', '按规格']],
  finderIndustry: ['1 · Your industry', '1 · 您的行业'],
  finderEquipment: ['2 · Equipment', '2 · 设备类型'],
  finderType: ['2 · Product type', '2 · 产品类别'],
  finderSearch: ['3 · Search', '3 · 搜索'],
  finderAll: ['All product types', '全部产品类别'],
  finderShow: ['Show products', '查找产品'],
  finderPopular: ['Popular right now:', '热门产品：'],

  whoWeServe: ['Who we serve', '服务对象'],
  whoWeServeTitle: ['Solutions built around your operation', '为您的业务量身定制的方案'],
  whoWeServeText: ['Pick your business type to see recommended products, pack sizes and services.', '选择您的业务类型，查看推荐产品、包装规格与服务。'],
  recommended: ['Recommended:', '推荐产品：'],
  viewFor: ['View products', '查看产品'],

  trustedTitle: ['Trusted by businesses', '值得信赖的合作伙伴'],
  trustedTitle2: ["that can't afford downtime.", '因为停机的代价太高。'],

  featured: ['Featured products', '主推产品'],
  featuredTitle: ['High performance, every category', '每个类别，都是高性能'],
  productsAcross: ['Products across 4 categories', '款产品，涵盖 4 大类别'],
  productsAcrossText: ['Filter by brand, application and specification to find the exact fit.', '按品牌、应用场景与规格筛选，快速找到合适的产品。'],
  openCatalogue: ['Open catalogue', '打开产品目录'],

  qualityKicker: ['Quality you can verify', '品质可查证'],
  qualityTitle: ['Formulated to meet international standards', '符合国际标准的配方'],
  qualityText: [
    'Every product ships with a technical data sheet. Our engine oils are licensed to current API service categories and meet leading OEM requirements.',
    '每款产品均附技术数据表。引擎机油通过现行 API 服务等级认证，并符合主流原厂要求。',
  ],
  brandsWeCarry: ['Our brands', '我们的品牌'],

  // 关于我们
  aboutKicker: ['About McInter', '关于 McInter'],
  aboutTitle: ['More than a lubricant supplier', '不只是润滑油供应商'],
  aboutSince: ['Manufacturing since 1979', '自 1979 年起专注制造'],
  aboutIntro: [
    'We manufacture and supply lubricants to workshops, fleets, factories and plantations across Malaysia — and help them choose the right product, the right dosage and the right service interval.',
    '我们生产并供应润滑油给马来西亚各地的车行、车队、工厂与种植园，并协助客户选择正确的产品、添加比例与保养周期。',
  ],
  ourStory: ['Our story', '我们的故事'],
  whyUs: ['Why McInter', '为什么选择 McInter'],
  ourBrands: ['Our brands', '我们的品牌'],

  // 产品页
  catalogueTitle: ['Product Catalogue', '产品目录'],
  catalogueText: ['Find the right lubricant by brand, category, application or specification.', '按品牌、类别、应用场景或规格，找到合适的润滑油。'],
  searchPlaceholder: ['Search by product name, code or spec…', '搜索产品名称、型号或规格…'],
  search: ['Search', '搜索'],
  filters: ['Filters', '筛选'],
  clearAll: ['Clear all', '清除全部'],
  brand: ['Brand', '品牌'],
  productType: ['Product type', '产品类别'],
  application: ['Application', '应用场景'],
  specification: ['Specification', '规格'],
  packSize: ['Pack size', '包装规格'],
  allProducts: ['All products', '全部产品'],
  products: ['products', '款产品'],
  items: ['items', '款'],
  sortBy: ['Sort by', '排序'],
  sortRecommended: ['Recommended', '推荐'],
  noResults: ['No products match these filters.', '没有符合筛选条件的产品。'],
  needRecommendation: ['Need a recommendation?', '不确定选哪一款？'],
  needRecommendationText: [
    'Send us your machine model or current oil — our technical team replies within one working day.',
    '把机械型号或现用油品发给我们，技术团队一个工作日内回复。',
  ],

  // 产品详情
  specifications: ['Specifications', '技术规格'],
  packaging: ['Packaging', '包装规格'],
  dosage: ['Application & dosage', '使用方法与比例'],
  keyFeatures: ['Key features', '主要特点'],
  suitableFor: ['Suitable for', '适用场景'],
  productCode: ['Product code', '产品编号'],
  relatedProducts: ['Related products', '相关产品'],
  imagePending: ['Product photo to be provided', '产品实拍图待提供'],
  bestSeller: ['Best seller', '热销'],
  enquireProduct: ['Enquire about this product', '咨询这款产品'],

  // 经销商
  dealerKicker: ['Dealer programme', '经销商计划'],
  dealerTitle: ['Become a McInter dealer', '成为 McInter 经销商'],
  dealerText: [
    'Join our growing network of resellers and workshops. Protected territory, tiered pricing, training and fast restock.',
    '加入我们不断扩大的经销商与车行网络。区域保护、阶梯价格、产品培训、快速补货。',
  ],
  dealerBenefits: ['What you get', '您将获得'],
  dealerSteps: ['How it works', '合作流程'],
  dealerForm: ['Dealer application', '经销商申请'],
  dealerFormText: ['Fill in the form and our team will contact you within one working day.', '填写表单，我们的团队将在一个工作日内与您联系。'],

  // 联系
  contactTitle: ['Contact us', '联系我们'],
  contactText: ['Tell us what you need — product enquiry, pricing, or technical advice.', '告诉我们您的需求——产品咨询、报价或技术建议。'],
  visitUs: ['Visit us', '公司地址'],
  reachAnytime: ['Anytime, anywhere', '随时随地'],
  companyDetails: ['Company details', '公司资料'],
  registeredName: ['Registered name', '注册名称'],
  established: ['Established', '成立时间'],
  technology: ['Core technology', '核心技术'],
  ownBrand: ['Our product brand', '产品品牌'],
  globalReach: ['Global reach', '全球布局'],
  sevenContinents: ['Strategic locations across all seven continents', '业务据点遍及七大洲'],
  esterExpertise: ['Synthetic polyol esters, with Calumet Specialty Products Partners, L.P.', '合成多元醇酯，与 Calumet Specialty Products Partners, L.P. 合作'],
  callUs: ['Call us', '电话'],
  emailUs: ['Email us', '邮箱'],
  openingHours: ['Opening hours', '营业时间'],
  sendMessage: ['Send via WhatsApp', '通过 WhatsApp 发送'],

  // 表单
  formName: ['Name', '姓名'],
  formCompany: ['Company', '公司名称'],
  formPhone: ['Phone / WhatsApp', '电话 / WhatsApp'],
  formEmail: ['Email', '邮箱'],
  formLocation: ['Business location', '所在地区'],
  formBusinessType: ['Business type', '业务类型'],
  formInterest: ['Product interest', '感兴趣的产品'],
  formMessage: ['Message', '留言'],
  formRequired: ['Required', '必填'],
  formOpeningWhatsapp: ['Opening WhatsApp with your details filled in…', '正在打开 WhatsApp，内容已填好…'],
  formBlocked: ['Tap here to open WhatsApp', '点这里打开 WhatsApp'],
  formHint: [
    'Your details are sent to us on WhatsApp — you can check the message before it goes.',
    '内容会通过 WhatsApp 发给我们，发送前你可以先检查一遍。',
  ],

  // 页脚
  footerAbout: [
    'Manufacturer of engine oils, lubricant additives and greases under the TL Lubricants (TrusynLube) brand, serving workshops, fleets and industry across Malaysia.',
    'TL Lubricants (TrusynLube) 品牌引擎机油、润滑油添加剂与润滑脂制造商，服务马来西亚各地车行、车队与工业客户。',
  ],
  solutions: ['Solutions', '解决方案'],
  company: ['Company', '公司'],
  rights: ['All rights reserved.', '版权所有。'],
  trademark: ['“TL Lubricants” and “TrusynLube” are trademarks of McInter World Wide.', '「TL Lubricants」与「TrusynLube」为 McInter World Wide 的商标。'],
} as const;

export function t(key: keyof typeof UI, lang: Lang): string {
  const v = UI[key] as readonly string[];
  return v[lang === 'en' ? 0 : 1];
}

export const idx = (lang: Lang) => (lang === 'en' ? 0 : 1);
