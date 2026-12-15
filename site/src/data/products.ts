// 产品数据 —— 网站所有产品页面的唯一数据源。
// 来源：docs/mcinter/products.md（官网抓取）+ docs/ 里的 TL 技术说明书；
// 2026-10-13 起以客户发来的 1 升新瓶标签与实拍为准（docs/new/）；
// 2026-10-14 加入 4 升瓶实拍、齿轮油 / ATF 标签与 TL 288 说明书（同在 docs/new/）。
// 新增产品：在 PRODUCTS 里加一条即可，产品页和筛选会自动更新。

import type { Lang } from './site';

export type CategoryId = 'engine-oils' | 'gear-oils' | 'atf' | 'additives' | 'grease' | 'maintenance';
export type AppId = 'auto' | 'fleet' | 'industry' | 'agri' | 'construction';

export interface Bi { en: string; zh: string }

export interface Product {
  slug: string;
  code: string;               // 显示用型号
  productCode?: string;       // 厂方产品编号
  brand: 'tl';
  line?: string;              // TRUSYNLUBE / TRUSOUTH 等系列
  category: CategoryId;
  group?: Bi;                 // 类别内的小分组
  name: Bi;
  summary: Bi;
  specs?: { api?: string; ilsac?: string; sae?: string; acea?: string; jaso?: string; nlgi?: string };
  badges: string[];           // 产品卡上的规格标签
  hot?: boolean;              // 客户说是畅销货，产品卡和详情页显示「热销」
  packs: (Bi & { img?: string })[];   // img：public/images/products/ 下的包装图
  dosage?: Bi;
  features?: Bi[];
  apps: AppId[];
  image?: string;             // public/images/products/ 下的文件名
  imagePack?: Bi;             // 主图是哪种包装（产品卡右上角），不填就取第一个包装
  imagePending?: boolean;     // true = 等客户提供实拍图
  source: 'website' | 'brochure';
}

export const CATEGORIES: { id: CategoryId; name: Bi; desc: Bi; icon: string }[] = [
  {
    id: 'engine-oils',
    name: { en: 'Engine Oils', zh: '引擎机油' },
    desc: {
      en: 'Fully and semi-synthetic oils for turbo petrol and heavy-duty diesel engines.',
      zh: '全合成与半合成机油，适用涡轮增压汽油及重型柴油引擎。',
    },
    icon: 'oil',
  },
  {
    id: 'gear-oils',
    name: { en: 'Gear Oils', zh: '齿轮油' },
    desc: {
      en: 'Long-life EP gear oils meeting API GL-4, GL-5 and GL-6 for manual gearboxes and differentials.',
      zh: '长效极压齿轮油，符合 API GL-4、GL-5 与 GL-6，适用手动变速箱与差速器。',
    },
    icon: 'gear',
  },
  {
    id: 'atf',
    name: { en: 'Automatic Transmission Fluids', zh: '自动变速箱油（ATF）' },
    desc: {
      en: 'Synthetic ATF and CVT fluids matched to the transmission maker’s specification.',
      zh: '合成自动变速箱油与 CVT 油，按变速箱厂规格对应选用。',
    },
    icon: 'atf',
  },
  {
    id: 'additives',
    name: { en: 'Additives & Treatments', zh: '添加剂与处理剂' },
    desc: {
      en: 'Upgrade engine oil, gear oil, transmission fluid and fuel for longer life and lower cost.',
      zh: '升级机油、齿轮油、变速箱油与燃油，延长寿命、降低成本。',
    },
    icon: 'drop',
  },
  {
    id: 'grease',
    name: { en: 'Greases', zh: '润滑脂' },
    desc: {
      en: 'General-purpose and high-temperature EP greases for bearings and heavy machinery.',
      zh: '通用型与高温极压润滑脂，适用轴承和重型机械。',
    },
    icon: 'grease',
  },
  {
    id: 'maintenance',
    name: { en: 'Maintenance Care', zh: '保养用品' },
    desc: {
      en: 'Cooling-system protection and engine flushing for workshop servicing.',
      zh: '冷却系统保护与引擎清洗，车行保养必备。',
    },
    icon: 'tool',
  },
];

export const APPLICATIONS: { id: AppId; name: Bi }[] = [
  { id: 'auto', name: { en: 'Automotive & Workshop', zh: '汽车与车行' } },
  { id: 'fleet', name: { en: 'Fleet & Transport', zh: '车队与运输' } },
  { id: 'industry', name: { en: 'Industrial & Manufacturing', zh: '工业与制造' } },
  { id: 'agri', name: { en: 'Agriculture & Plantation', zh: '农业与种植园' } },
  { id: 'construction', name: { en: 'Construction & Heavy Equipment', zh: '建筑与重型机械' } },
];

// 包装规格
// 机油：客户 2026-10-13 告知 1 升 / 20 升 / 208 升；有 4 升实拍的 9 款再加 4 升（2026-10-14）
// 齿轮油：1 升 / 18 或 20 升胶桶 / 208 升；ATF：1 升 / 20 升 / 208 升（客户 2026-10-14）
// 添加剂：1 升按 2026-10 新瓶标签（取代旧 250 毫升瓶）；20 升胶桶、200 升铁桶按原官网
// TL 56 没有新标签，仍按原官网 250 毫升；TL 10 只有新标签上的 1 升
const PACK_1L = { en: '1 L bottle', zh: '1 升瓶装' };
const PACK_PAIL = { en: '20 L pail', zh: '20 升胶桶', img: 'pack-pail-20l-trusyn.webp' };
const PACK_4L = { en: '4 L bottle', zh: '4 升瓶装' };
const DRUM_208L = { en: '208 L drum', zh: '208 升铁桶', img: 'pack-drum-208l.webp' };
const PACKS: Product['packs'] = [PACK_1L, PACK_PAIL, DRUM_208L];
const PACKS_4L: Product['packs'] = [PACK_1L, PACK_4L, PACK_PAIL, DRUM_208L];
const PACKS_GEAR: Product['packs'] = [PACK_1L, { en: '18 L / 20 L pail', zh: '18 升／20 升胶桶', img: 'pack-pail-20l-trusyn.webp' }, DRUM_208L];
const PAIL_KG = (kg: number) => ({ en: `${kg} kg pail`, zh: `${kg} 公斤桶装`, img: 'pack-pail-20l-trusyn.webp' });
const DRUM_200L = { en: '200 L drum', zh: '200 升铁桶', img: 'pack-drum-208l.webp' };
const PACK_ADDITIVE: Product['packs'] = [PACK_1L, PACK_PAIL, DRUM_200L];
const PACK_ADDITIVE_250ML: Product['packs'] = [{ en: '250 ml × 24 per case', zh: '250 毫升 × 24 瓶／箱' }, PACK_PAIL, DRUM_200L];

const PROTECTOR: Bi = {
  en: 'Built on the highest-grade base oils and the proprietary “PROTECTOR” additive for long service life under high-speed, turbocharged conditions.',
  zh: '采用最高等级基础油，搭配专有添加剂「PROTECTOR」，在高转速、涡轮增压工况下依然耐久。',
};

// 齿轮油 4 个黏度共用的标签文字
const GEAR_SUMMARY: Bi = {
  en: 'Premium multi-grade EP gear oil with CTA (Compensatory Thermostat Action) — meets and surpasses API GL-4, GL-5 and GL-6.',
  zh: '高级多级极压齿轮油，采用 CTA（补偿式恒温作用）技术——符合并超越 API GL-4、GL-5 与 GL-6。',
};
const GEAR_FEATURES: Bi[] = [
  { en: 'Follows the gear train and stays in position', zh: '紧随齿轮系、附着不流失' },
  { en: 'Keeps a fine protective film on metal surfaces, even after wiping', zh: '在金属表面保留一层保护油膜，擦拭后依然存在' },
  { en: 'Keeps friction surfaces from direct contact, oxidation and corrosion', zh: '避免摩擦面直接接触，防止氧化与腐蚀' },
  { en: 'Long-life extreme-pressure formula', zh: '长效极压配方' },
];

// 4 升瓶标签上的适用里程
const FOR_NEW_100K: Bi = { en: 'Suitable for new cars and engines over 100,000 km', zh: '适用新车及行驶超过 100,000 公里的引擎' };
const FOR_OLD_100K: Bi = { en: 'Suitable for older engines and those over 100,000 km', zh: '适用老旧引擎及行驶超过 100,000 公里的引擎' };

export const PRODUCTS: Product[] = [
  // ---------- 引擎机油：全合成 ----------
  // 2026-10-14 起 9 款汽油车机油的规格以 4 升新瓶标签为准
  {
    slug: 'trusyn-0w20', code: 'TL 117 TRUSYN 0W-20', productCode: '500020', brand: 'tl', line: 'TRUSYNLUBE SynthoBoost',
    category: 'engine-oils', group: { en: 'Fully Synthetic', zh: '全合成' },
    name: { en: 'Fully Synthetic Engine Oil 0W-20', zh: '全合成引擎机油 0W-20' },
    summary: PROTECTOR,
    specs: { api: 'SP', ilsac: 'GF-6B', sae: '0W-20', acea: 'A5 / B5' },
    badges: ['API SP', 'ILSAC GF-6B', 'SAE 0W-20'],
    packs: PACKS_4L, apps: ['auto', 'fleet'], image: 'trusynlube-4l-fully-0w20-v2.webp', imagePack: PACK_4L, source: 'website',
  },
  {
    slug: 'trusyn-0w30', code: 'TL 117 TRUSYN 0W-30', productCode: '500030', brand: 'tl', line: 'TRUSYNLUBE SynthoBoost',
    category: 'engine-oils', group: { en: 'Fully Synthetic', zh: '全合成' },
    name: { en: 'Fully Synthetic Engine Oil 0W-30', zh: '全合成引擎机油 0W-30' },
    summary: PROTECTOR,
    specs: { api: 'SP', ilsac: 'GF-6A', sae: '0W-30', acea: 'A3 / B4' },
    badges: ['API SP', 'ILSAC GF-6A', 'SAE 0W-30'],
    packs: PACKS_4L, apps: ['auto', 'fleet'], image: 'trusynlube-4l-fully-0w30.webp', imagePack: PACK_4L, source: 'website',
    features: [FOR_NEW_100K],
  },
  {
    slug: 'trusyn-0w40', code: 'TL 117 TRUSYN 0W-40', productCode: '500040', brand: 'tl', line: 'TRUSYNLUBE SynthoBoost',
    category: 'engine-oils', group: { en: 'Fully Synthetic', zh: '全合成' },
    name: { en: 'Fully Synthetic Engine Oil 0W-40', zh: '全合成引擎机油 0W-40' },
    summary: PROTECTOR,
    specs: { api: 'SP', ilsac: 'GF-6B', sae: '0W-40', acea: 'A3 / B4' },
    badges: ['API SP', 'ILSAC GF-6B', 'SAE 0W-40'],
    packs: PACKS_4L, apps: ['auto', 'fleet'], image: 'trusynlube-4l-fully-0w40.webp', imagePack: PACK_4L, source: 'website',
    features: [FOR_NEW_100K],
  },
  {
    slug: 'trusyn-racing-0w50', code: 'TL TRUSYN Racing 0W-50', productCode: '500117', brand: 'tl', line: 'TRUSYNLUBE SynthoBoost',
    category: 'engine-oils', group: { en: 'Fully Synthetic', zh: '全合成' },
    name: { en: 'Professional Paraffin Racing Motor Oil 0W-50', zh: '专业石蜡基赛车机油 0W-50' },
    summary: {
      en: 'Formulated for the demands of modern high-performance and racing applications.',
      zh: '专为现代高性能与赛车应用的严苛工况调配。',
    },
    specs: { api: 'SP', ilsac: 'GF-6B', sae: '0W-50', acea: 'A3 / B4' },
    badges: ['API SP', 'ILSAC GF-6B', 'SAE 0W-50'],
    packs: PACKS_4L, apps: ['auto'], image: 'bottle-racing-0w50-1l.webp', imagePack: PACK_4L, source: 'website',
    features: [FOR_NEW_100K],
  },
  {
    slug: 'trusyn-5w30', code: 'TL 117 TRUSYN 5W-30', productCode: '500530', brand: 'tl', line: 'TRUSYNLUBE SynthoBoost',
    category: 'engine-oils', group: { en: 'Fully Synthetic', zh: '全合成' },
    name: { en: 'Fully Synthetic Engine Oil 5W-30', zh: '全合成引擎机油 5W-30' },
    summary: {
      en: 'Exceptional dispersion and detergency keep the engine clean and extend its service life.',
      zh: '优异的分散性与清净性，保持引擎洁净、延长使用寿命。',
    },
    specs: { api: 'SP', ilsac: 'GF-6A', sae: '5W-30', acea: 'A3 / B4' },
    badges: ['API SP', 'ILSAC GF-6A', 'SAE 5W-30'],
    packs: PACKS_4L, apps: ['auto', 'fleet'], image: 'trusynlube-4l-fully-5w30.webp', imagePack: PACK_4L, source: 'website',
    features: [FOR_NEW_100K],
  },
  {
    // 2026-10-13 按 1 升新瓶（SynthoBoost）正反面标签更新；规格沿用 1 升标签（比 4 升标签详细）
    slug: 'trusyn-5w40', code: 'TL 117 TRUSYN 5W-40', productCode: '500545', brand: 'tl', line: 'TRUSYNLUBE SynthoBoost',
    category: 'engine-oils', group: { en: 'Fully Synthetic', zh: '全合成' },
    name: { en: 'Fully Synthetic Petrol Passenger Car Motor Oil 5W-40', zh: '全合成汽油轿车机油 5W-40' },
    summary: {
      en: 'Designed for high-performance engines — robust protection and performance even under severe driving conditions.',
      zh: '专为高性能引擎设计——即使在严苛驾驶条件下，依然提供可靠的保护与性能。',
    },
    specs: { api: 'SP', ilsac: 'GF-6A', sae: '5W-40', acea: 'A3 / B4 / C3' },
    badges: ['API SP', 'ILSAC GF-6A', 'SAE 5W-40'],
    packs: [{ ...PACK_1L, img: 'trusynlube-1l-fully-5w40.png' }, PACK_4L, PACK_PAIL, DRUM_208L],
    apps: ['auto', 'fleet'], image: 'trusynlube-4l-fully-5w40.webp', imagePack: PACK_4L, source: 'brochure',
    features: [
      { en: 'Outstanding high-temperature protection', zh: '出色的高温保护' },
      { en: 'Superior wear protection for older engines', zh: '为老旧引擎提供卓越的抗磨保护' },
      { en: 'Enhanced engine cleanliness', zh: '提升引擎清洁度' },
      { en: 'Excellent shear stability', zh: '优异的剪切稳定性' },
      { en: 'Suitable for new cars and engines over 200,000 km', zh: '适用新车及行驶超过 200,000 公里的引擎' },
    ],
  },
  {
    slug: 'trusyn-promax-10w40', code: 'TL 117 TRUSYN PROMAX 10W-40', productCode: '501040', brand: 'tl', line: 'TRUSYNLUBE PROMAX SynthoBoost',
    category: 'engine-oils', group: { en: 'Fully Synthetic', zh: '全合成' },
    name: { en: 'Fully Synthetic Engine Oil 10W-40 PROMAX', zh: '全合成引擎机油 10W-40 PROMAX' },
    summary: PROTECTOR,
    specs: { api: 'CK-4 / SN', ilsac: 'GF-6B', sae: '10W-40', acea: 'C3 / A3 / B4 / E7' },
    badges: ['API CK-4 / SN', 'ILSAC GF-6B', 'SAE 10W-40'],
    packs: PACKS_4L, apps: ['auto', 'fleet', 'construction'], image: 'trusynlube-4l-fully-10w40-promax.webp', imagePack: PACK_4L, source: 'website',
    features: [FOR_OLD_100K],
  },
  // ---------- 引擎机油：摩托车 ----------
  {
    // 客户 2026-10-13 发来的 1 升新瓶实拍；厂方型号与产品编号未提供
    slug: 'trusyn-4t-5w40', code: 'TRUSYNLUBE 4T 5W-40', brand: 'tl', line: 'TRUSYNLUBE ClutchPro Defender',
    category: 'engine-oils', group: { en: 'Motorcycle (4T)', zh: '摩托车（四冲程）' },
    name: { en: 'Fully Synthetic 4-Stroke Motor Oil 5W-40', zh: '全合成四冲程摩托车机油 5W-40' },
    summary: {
      en: 'Fully synthetic 4-stroke motor oil for mopeds and big bikes.',
      zh: '全合成四冲程摩托车机油，适用小型摩托与大型重机。',
    },
    specs: { api: 'SP', sae: '5W-40', jaso: 'MA2' },
    badges: ['API SP', 'JASO MA2', 'SAE 5W-40'],
    packs: PACKS, apps: ['auto'], image: 'trusynlube-1l-4t-5w40.png', source: 'brochure',
  },
  // ---------- 引擎机油：半合成 ----------
  {
    slug: 'trusyn-semi-5w30', code: 'TL 113 TRUSYN 5W-30', productCode: '50530.5', brand: 'tl', line: 'TRUSYNLUBE UltraGuard',
    category: 'engine-oils', group: { en: 'Semi Synthetic', zh: '半合成' },
    name: { en: 'Semi-Synthetic Turbo Engine Oil 5W-30', zh: '半合成涡轮引擎机油 5W-30' },
    summary: {
      en: 'Semi-synthetic oil for petrol passenger cars and diesel engines — for new cars and engines under 100,000 km.',
      zh: '半合成机油，适用汽油轿车与柴油引擎——适合新车及行驶 100,000 公里以内的引擎。',
    },
    specs: { api: 'SP', ilsac: 'GF-6A', sae: '5W-30', acea: 'A3 / B4' },
    badges: ['API SP', 'ILSAC GF-6A', 'SAE 5W-30'],
    packs: PACKS_4L, apps: ['auto'], image: 'trusynlube-4l-semi-5w30.webp', imagePack: PACK_4L, source: 'website',
    features: [{ en: 'Suitable for new cars and engines under 100,000 km', zh: '适用新车及行驶 100,000 公里以内的引擎' }],
  },
  {
    slug: 'trusyn-semi-10w40', code: 'TL 113 TRUSYN PROMAX 10W-40', productCode: '501040.5', brand: 'tl', line: 'TRUSYNLUBE PROMAX UltraGuard',
    category: 'engine-oils', group: { en: 'Semi Synthetic', zh: '半合成' },
    name: { en: 'Semi-Synthetic Turbo Engine Oil 10W-40', zh: '半合成涡轮引擎机油 10W-40' },
    summary: {
      en: 'Built for older engines and those past 100,000 km that need extra protection against wear and oil consumption.',
      zh: '为老旧引擎及行驶超过 100,000 公里的引擎打造，加强抗磨保护、减少机油消耗。',
    },
    specs: { api: 'SP', ilsac: 'GF-6B', sae: '10W-40', acea: 'C3 / A3 / B4 / E7' },
    badges: ['API SP', 'ILSAC GF-6B', 'SAE 10W-40'],
    packs: PACKS_4L, apps: ['auto', 'fleet'], image: 'trusynlube-4l-semi-10w40-promax.webp', imagePack: PACK_4L, source: 'website',
    features: [FOR_OLD_100K],
  },
  {
    // 原 TL 109S（旧说明书 docs/TL 109S_.pdf）；客户 2026-10-19 改为 TL 117 酯类赛车机油，
    // 名称、规格与卖点一律按 1 升新瓶标签（ESTER RACING ENGINE OIL / SAE 0W-50 / API SQ），
    // 旧的 VDS-4.5 柴油车队文案与认证已全部删除
    slug: 'tl-117', code: 'TL 117', brand: 'tl', line: 'TRUSYN',
    category: 'engine-oils', group: { en: 'Fully Synthetic', zh: '全合成' },
    name: { en: 'Fully Synthetic Racing Ester Engine Oil', zh: '全合成酯类赛车引擎机油' },
    summary: {
      en: 'Fully synthetic ester formulation on a paraffinic base — built for racing and heavy-duty engines run hard and hot.',
      zh: '全合成酯类配方加石蜡基础油，专为高转速、高温工况下的赛车与重负荷引擎调配。',
    },
    specs: { api: 'SQ', sae: '0W-50', acea: 'C3' },
    badges: ['API SQ', 'ACEA C3', 'SAE 0W-50'],
    packs: PACKS, apps: ['auto', 'fleet'], image: 'bottle-racing-0w50-1l.webp', source: 'brochure',
    features: [
      { en: 'Superior wear protection', zh: '卓越的抗磨保护' },
      { en: 'Excellent thermal and oxidation stability', zh: '出色的热稳定性与抗氧化性' },
      { en: 'High performance for racing and heavy duty', zh: '赛车与重负荷工况下的高性能表现' },
    ],
  },
  {
    // TL 109：2026-10-13 新瓶标签（SAE 0W-50）
    slug: 'tl-109', code: 'TL 109', brand: 'tl', line: 'TRUSYN',
    category: 'engine-oils', group: { en: 'Heavy-Duty Diesel', zh: '重型柴油' },
    name: { en: 'Fully Synthetic + Paraffinic Base VDS-4.5 Diesel Engine Oil', zh: '全合成 + 石蜡基 VDS-4.5 柴油引擎机油' },
    summary: {
      en: 'Fully synthetic plus paraffinic base oil for turbocharged diesel and petrol engines — oil change intervals up to 60,000 km.',
      zh: '全合成加石蜡基础油，适用涡轮增压柴油与汽油引擎——换油周期可达 60,000 公里。',
    },
    specs: { api: 'CK-4, CI-4 / SQ, SP', sae: '0W-50', acea: 'E9' },
    badges: ['API CK-4', 'ACEA E9', 'SAE 0W-50', 'Up to 60,000 km'],
    packs: PACKS, apps: ['fleet', 'construction', 'agri'], image: 'bottle-tl109-1l.webp', source: 'brochure',
    features: [
      { en: 'Up to 0.6% fuel economy gain', zh: '燃油经济性最高提升 0.6%' },
      { en: 'Lower viscosity reduces fuel consumption', zh: '较低黏度，降低油耗' },
      { en: 'Protects cylinders, pistons, rings and valve-train components', zh: '保护气缸、活塞、活塞环与气门机构' },
      { en: 'Exceptional anti-wear, deposit and soot control', zh: '卓越的抗磨、抗沉积与控制碳烟能力' },
      { en: 'Approvals: MTU Type 2.1, MB 228.31, DFS 93K222, Mack EOS-4.5, Renault RLD-3, Deutz DQC III-18 LA, Cummins CES 20086, Caterpillar ECF-3', zh: '认证：MTU Type 2.1、MB 228.31、DFS 93K222、Mack EOS-4.5、Renault RLD-3、Deutz DQC III-18 LA、Cummins CES 20086、Caterpillar ECF-3' },
    ],
  },
  // ---------- 齿轮油（2026-10-14 1 升新标签，4 个黏度标签内容相同）----------
  {
    slug: 'tl-156-80w90', code: 'TL 156 SAE 80W-90', brand: 'tl', line: 'Special Long Life EP Gear Oil',
    category: 'gear-oils',
    name: { en: 'Special Long Life EP Gear Oil SAE 80W-90', zh: '特级长效极压齿轮油 SAE 80W-90' },
    summary: GEAR_SUMMARY,
    specs: { api: 'GL-4 / GL-5 / GL-6', sae: '80W-90' },
    badges: ['API GL-4 / GL-5 / GL-6', 'SAE 80W-90'],
    packs: PACKS_GEAR, apps: ['auto', 'fleet', 'construction', 'agri'], image: 'bottle-tl156-80w90-1l.webp', source: 'brochure',
    features: GEAR_FEATURES,
  },
  {
    slug: 'tl-156-75w90', code: 'TL 156 SAE 75W-90', brand: 'tl', line: 'Special Long Life EP Gear Oil',
    category: 'gear-oils',
    name: { en: 'Special Long Life EP Gear Oil SAE 75W-90', zh: '特级长效极压齿轮油 SAE 75W-90' },
    summary: GEAR_SUMMARY,
    specs: { api: 'GL-4 / GL-5 / GL-6', sae: '75W-90' },
    badges: ['API GL-4 / GL-5 / GL-6', 'SAE 75W-90'],
    packs: PACKS_GEAR, apps: ['auto', 'fleet'], image: 'bottle-tl156-75w90-1l.webp', source: 'brochure',
    features: GEAR_FEATURES,
  },
  {
    slug: 'tl-156-70w80', code: 'TL 156 SAE 70W-80', brand: 'tl', line: 'Special Long Life EP Gear Oil',
    category: 'gear-oils',
    name: { en: 'Special Long Life EP Gear Oil SAE 70W-80', zh: '特级长效极压齿轮油 SAE 70W-80' },
    summary: GEAR_SUMMARY,
    specs: { api: 'GL-4 / GL-5 / GL-6', sae: '70W-80' },
    badges: ['API GL-4 / GL-5 / GL-6', 'SAE 70W-80'],
    packs: PACKS_GEAR, apps: ['auto', 'fleet'], image: 'bottle-tl156-70w80-1l.webp', source: 'brochure',
    features: GEAR_FEATURES,
  },
  {
    slug: 'tl-156-85w140', code: 'TL 156 SAE 85W-140', brand: 'tl', line: 'Special Long Life EP Gear Oil',
    category: 'gear-oils',
    name: { en: 'Special Long Life EP Gear Oil SAE 85W-140', zh: '特级长效极压齿轮油 SAE 85W-140' },
    summary: GEAR_SUMMARY,
    specs: { api: 'GL-4 / GL-5 / GL-6', sae: '85W-140' },
    badges: ['API GL-4 / GL-5 / GL-6', 'SAE 85W-140'],
    packs: PACKS_GEAR, apps: ['fleet', 'construction', 'agri', 'industry'], image: 'bottle-tl156-85w140-1l.webp', source: 'brochure',
    features: GEAR_FEATURES,
  },
  // ---------- 自动变速箱油（2026-10-14 1 升新标签）----------
  {
    slug: 'tl-100-atf-fe', code: 'TL 100 ATF FE', brand: 'tl', line: 'TL CVT FE',
    category: 'atf',
    name: { en: 'Synthetic CVT Transmission Fluid FE', zh: '合成 CVT 无级变速箱油 FE' },
    summary: {
      en: 'Multi-vehicle synthetic fluid for CVT passenger cars that drive through steel chains or belts — strong power transfer and better fuel economy.',
      zh: '多车型合成变速箱油，适用以钢链或钢带传动的 CVT 轿车——动力传递出色，更省油。',
    },
    badges: ['CVT fluid', 'Synthetic', 'Multi-vehicle'],
    packs: PACKS, apps: ['auto'], image: 'bottle-tl100-fe-1l.webp', source: 'brochure',
    features: [
      { en: 'Synthetic base oils with friction modifiers, detergent-dispersants and oxidation inhibitors', zh: '合成基础油，含摩擦改进剂、清净分散剂与抗氧化剂' },
      { en: 'Outstanding power transmission and better fuel economy in modern CVTs', zh: '在现代 CVT 中动力传递出色、更省油' },
      { en: 'For vehicles calling for: Toyota / Lexus FE & TC, Honda HCF-2, Nissan NS-1 / NS-2 / NS-3, Mitsubishi CVTF-J1 / J4, Subaru Lineartronic CVTF / CVTF-II, Suzuki CVT Green 1 / 2, Daihatsu CVTF-DFE / DTC, Mazda CVTF 3320, GM CVTF i-Green2, Audi / VW G 052 180 / G 052 516 A2', zh: '适用要求以下规格的车型：Toyota / Lexus FE 与 TC、Honda HCF-2、Nissan NS-1 / NS-2 / NS-3、Mitsubishi CVTF-J1 / J4、Subaru Lineartronic CVTF / CVTF-II、Suzuki CVT Green 1 / 2、Daihatsu CVTF-DFE / DTC、Mazda CVTF 3320、GM CVTF i-Green2、Audi / VW G 052 180 / G 052 516 A2' },
    ],
  },
  {
    slug: 'tl-100-atf-hcf2', code: 'TL 100 ATF HCF2', brand: 'tl', line: 'TL SYN ATF CVT HF-2',
    category: 'atf',
    name: { en: 'Fully Synthetic CVT Fluid HCF-2', zh: '全合成 CVT 变速箱油 HCF-2' },
    summary: {
      en: 'Fully synthetic special fluid for Honda CVTs that call for HCF-2 — use it only where the original Honda part number matches.',
      zh: '全合成专用变速箱油，适用指定 HCF-2 的本田 CVT——请按原厂油品编号对应使用。',
    },
    badges: ['CVT fluid', 'Fully synthetic', 'Honda HCF-2'],
    packs: PACKS, apps: ['auto'], image: 'bottle-tl100-hcf2-1l.webp', source: 'brochure',
    features: [
      { en: 'Very good lubricity even at low temperatures', zh: '低温下依然润滑良好' },
      { en: 'Very high, stable viscosity index and very good oxidation stability', zh: '黏度指数高且稳定，抗氧化性能优异' },
      { en: 'Protects against high pressure, friction, wear, corrosion and foaming', zh: '抗高压、抗摩擦磨损、防腐蚀、抗泡沫' },
      { en: 'Neutral towards sealing materials', zh: '不侵蚀密封材料' },
      { en: 'Honda P/N 08200-HCF2, 08260-99964, 08260-99967, 08269-99904HE, 08269-99905HE', zh: '本田原厂编号 08200-HCF2、08260-99964、08260-99967、08269-99904HE、08269-99905HE' },
      { en: 'Recommended for: Accord IX / X, Civic IX / X, CR-V IV / V, City / Grace, HR-V II, Jazz / Fit III, Jade, Odyssey, Shuttle, Stepwgn, Vezel', zh: '推荐车型：Accord IX / X、Civic IX / X、CR-V IV / V、City / Grace、HR-V II、Jazz / Fit III、Jade、Odyssey、Shuttle、Stepwgn、Vezel' },
    ],
  },
  {
    slug: 'tl-100-atf-mv', code: 'TL 100 ATF MV', brand: 'tl',
    category: 'atf',
    name: { en: 'Fully Synthetic Multi-Vehicle ATF', zh: '全合成多车型自动变速箱油' },
    summary: {
      en: 'Fully synthetic multi-vehicle ATF that exceeds the requirements of European, North American and Asian transmission makers, including JASO 1-A.',
      zh: '全合成多车型自动变速箱油，超越欧洲、北美与亚洲变速箱厂的要求，包括 JASO 1-A。',
    },
    badges: ['Multi-vehicle', 'Fully synthetic', 'JASO 1-A'],
    packs: PACKS, apps: ['auto', 'fleet'], image: 'bottle-tl100-mv-1l.webp', source: 'brochure',
    features: [
      { en: 'Excellent thermal and oxidation stability', zh: '优异的热稳定性与抗氧化性' },
      { en: 'Better anti-shudder, torque capacity and low-temperature properties for a smoother shift feel', zh: '抗抖动、扭矩承载与低温性能更好，换挡手感更顺' },
      { en: 'Excellent anti-corrosion, foam inhibition and seal protection', zh: '优异的防腐蚀、抗泡沫与油封保护' },
      { en: 'Very high viscosity index and shear stability over the whole service life', zh: '黏度指数高、剪切稳定，整个使用周期都保持润滑' },
      { en: 'Exceeds: Dexron IID / III, Ford Mercon / Mercon V, Allison C4, MB 236.x, ZF TE-ML 03D / 04D / 14A / 14B / 17C, Toyota T-III / T-IV, Honda / Mitsubishi / KIA SP-III, Nissan Matic D / J / K, JASO M315, Voith H55.6335, VW G 052 025 / 055 / 162 / 990, Volvo 1161521 / 1161540 / 1161640', zh: '超越以下规格：Dexron IID / III、Ford Mercon / Mercon V、Allison C4、MB 236.x、ZF TE-ML 03D / 04D / 14A / 14B / 17C、Toyota T-III / T-IV、Honda / Mitsubishi / KIA SP-III、Nissan Matic D / J / K、JASO M315、Voith H55.6335、VW G 052 025 / 055 / 162 / 990、Volvo 1161521 / 1161540 / 1161640' },
    ],
  },
  {
    // 标签上还写了 “Meets Honda quality standards”，与“专为 BMW 调配”矛盾，未采用
    slug: 'tl-100-atf-zf', code: 'TL 100 ATF ZF', brand: 'tl',
    category: 'atf',
    name: { en: 'Synthetic PAO-Based ATF ZF', zh: '合成 PAO 自动变速箱油 ZF' },
    summary: {
      en: 'Synthetic automatic transmission fluid based on PAO, formulated specifically for BMW vehicles — smoother shifting at low and high temperatures.',
      zh: '以 PAO 为基础油的合成自动变速箱油，专为 BMW 车型调配——高低温下换挡都更顺畅。',
    },
    badges: ['PAO synthetic', 'For BMW'],
    packs: PACKS, apps: ['auto'], image: 'bottle-tl100-zf-1l.webp', source: 'brochure',
    features: [
      { en: 'Smoother shifting at low and high temperatures', zh: '高低温下换挡都更顺畅' },
      { en: 'Special ingredients protect seals and O-rings', zh: '特殊成分保护油封与 O 形圈' },
      { en: 'Low oxidation rates for longer fluid change intervals', zh: '氧化率低，换油周期更长' },
      { en: 'Excellent cold stability and low-temperature lubricity', zh: '优异的低温稳定性与低温润滑性' },
      { en: 'Protects against high pressure, friction, wear, corrosion and foaming', zh: '抗高压、抗摩擦磨损、防腐蚀、抗泡沫' },
    ],
  },
  // ---------- 添加剂 ----------
  {
    slug: 'tl-20', code: 'TL 20', productCode: '500A20', brand: 'tl', line: 'BlastTech',
    category: 'additives',
    name: { en: 'Crankcase Decarbonising Oil', zh: '曲轴箱积碳清洗油' },
    summary: {
      en: 'Removes harmful deposits and flushes out old oil without harming engine parts or seals.',
      zh: '清除引擎有害沉积物、冲洗旧油，不伤引擎部件与油封。',
    },
    badges: ['Pre-oil-change flush', 'Dosage 5–10%'],
    packs: PACK_ADDITIVE,
    dosage: {
      en: 'Use 5% to 10% of the oil volume. Add to the engine at operating temperature before draining the used oil, then drain while hot. Also suitable for hydraulic and gear systems.',
      zh: '按机油量的 5%–10% 添加。引擎达到工作温度后、放旧油前加入，趁热放油。也适用于液压与齿轮系统。',
    },
    apps: ['auto', 'fleet', 'industry'], image: 'bottle-tl20-1l.webp', source: 'brochure',
    features: [
      { en: 'Immediately removes gum and varnish deposits', zh: '快速清除胶质与积碳沉积' },
      { en: 'Neutralises acid content to prevent corrosion', zh: '中和酸性物质，防止腐蚀损害' },
      { en: 'Removes all harmful residues', zh: '清除所有有害残留物' },
      { en: 'Extends engine life and keeps the new oil at peak performance', zh: '延长引擎寿命，让新机油保持最佳性能' },
    ],
  },
  {
    slug: 'tl-30', code: 'TL 30', productCode: '500A30', brand: 'tl',
    category: 'additives',
    name: { en: 'Premium Pure Paraffinic Engine Oil Additive', zh: '优质纯石蜡基机油添加剂' },
    summary: {
      en: 'Premium paraffinic oil additive for all types of engines and industrial machines, formulated to prolong engine and machine life.',
      zh: '适用各类引擎与工业机械的优质石蜡基机油添加剂，专为延长引擎与机器寿命而调配。',
    },
    badges: ['Anti-wear', 'Anti-oxidation', 'Dosage 2–5%'],
    packs: PACK_ADDITIVE,
    dosage: {
      en: 'Engines: add when the engine is hot; dilute with oil if using a large volume. Machines: 2% to 5% of the oil volume, more for older or heavier machines.',
      zh: '引擎：须在热车时加入；用量较大时先用机油稀释。机械：按油量的 2%–5% 添加，旧机或重型机械可加大比例。',
    },
    apps: ['auto', 'fleet', 'industry'], image: 'bottle-tl30-1l.webp', source: 'brochure',
    features: [
      { en: 'Extends oil change intervals', zh: '延长换油周期' },
      { en: 'Increases power output; reduces wear and downtime', zh: '提升动力输出，减少磨损与停机' },
      { en: 'Reduces fuel or power consumption', zh: '降低燃油或电力消耗' },
      { en: 'Controls oil thinning and acid build-up', zh: '控制机油变稀与酸性物质积聚' },
      { en: 'Protects from the first revolution, for easier cold starts', zh: '从第一转开始保护，冷启动更轻松' },
    ],
  },
  {
    slug: 'tl-50', code: 'TL 50', productCode: '500A50', brand: 'tl',
    category: 'additives',
    name: { en: 'Premium High-Performance Gear Oil Additive', zh: '优质高性能齿轮油添加剂' },
    summary: {
      en: 'Industrial gear treatment that turns ordinary gear oil into super heavy-duty, high-technology gear oil — better efficiency, less downtime.',
      zh: '工业齿轮油处理剂，把普通齿轮油升级为超重负荷、高科技齿轮油——提升效率、减少停机。',
    },
    badges: ['Anti-wear', 'Dosage 2–7%'],
    packs: PACK_ADDITIVE,
    dosage: { en: 'Use 2% to 7% with existing gear oil; higher for older systems and faster water separation.', zh: '按现有齿轮油的 2%–7% 添加；旧系统或需加快油水分离时可加大比例。' },
    apps: ['industry', 'construction', 'agri'], image: 'bottle-tl50-1l.webp', source: 'brochure',
    features: [
      { en: 'Reduces heat build-up; cooler, quieter running', zh: '减少热量积聚，运转更凉、更安静' },
      { en: 'Smoother gear engagement', zh: '换挡啮合更顺畅' },
      { en: 'Extends gear and oil service life', zh: '延长齿轮与齿轮油寿命' },
      { en: 'Corrosion resistant; protects all gear systems', zh: '防腐蚀，保护所有齿轮系统' },
    ],
  },
  {
    slug: 'tl-56', code: 'TL 56', productCode: '500A56', brand: 'tl',
    category: 'additives',
    name: { en: 'Auto Transmission Fluid (ATF) Additive', zh: '自动变速箱油（ATF）添加剂' },
    summary: {
      en: 'For automatic transmissions, commercial vehicles and off-road trucks — also power steering and small hydraulic pumps.',
      zh: '适用自动变速箱、商用车与越野卡车——也可用于动力转向与小型液压泵。',
    },
    badges: ['Dosage 2–6%', 'ATF & power steering'],
    packs: PACK_ADDITIVE_250ML,
    dosage: { en: 'Add 2% to 6% to existing ATF; higher for heavy-duty components.', zh: '按现有 ATF 的 2%–6% 添加；重负荷部件可加大比例。' },
    apps: ['auto', 'fleet', 'agri', 'industry'], image: 'additive-tl56-250ml.png', source: 'website',
  },
  {
    slug: 'tl-80', code: 'TL 80', brand: 'tl',
    category: 'additives',
    name: { en: 'Premium Diesel Improver & Fuel Oil Additive', zh: '优质柴油改良剂与燃油添加剂' },
    summary: {
      en: 'Multi-functional additive for all diesel and fuel-oil powered engines — less black smoke, cleaner injectors, better fuel economy.',
      zh: '适用所有柴油及燃料油引擎的多功能添加剂——减少黑烟、清洁喷油嘴、提升燃油经济性。',
    },
    badges: ['Reduces black smoke', '1 L : 400–6,000 L'],
    packs: PACK_ADDITIVE,
    dosage: {
      en: 'Compatible with all diesel fuels. Fast results: 1 L to 400 L of diesel. Storage tanks: 1 L to 2,000 L. Fuel oil: 1 L to 3,000 L, up to 6,000 L.',
      zh: '适用所有柴油。快速见效：1 升兑 400 升柴油；储油罐：1 升兑 2,000 升；燃料油：1 升兑 3,000 升，最多 6,000 升。',
    },
    apps: ['fleet', 'construction', 'industry'], image: 'bottle-tl80-1l.webp', source: 'brochure',
    features: [
      { en: 'Improves fuel stability and economy', zh: '提升燃油稳定性与经济性' },
      { en: 'Cleans injectors; better performance and power', zh: '清洁喷油嘴，提升性能与动力' },
      { en: 'Improved engine wear protection and longer engine life', zh: '加强引擎抗磨保护，延长引擎寿命' },
      { en: 'Protects tanks from rusting', zh: '防止油罐生锈' },
    ],
  },
  {
    slug: 'tl-90', code: 'TL 90', brand: 'tl',
    category: 'additives',
    name: { en: 'Supreme Hydraulic Oil Protector Additive', zh: '高级液压油保护添加剂' },
    summary: {
      en: 'Turns ordinary hydraulic oil into high-performance oil — cooler, cleaner, free of cavitation damage.',
      zh: '把普通液压油变成高性能液压油——温度更低、更洁净、避免气蚀损伤。',
    },
    badges: ['Anti-foam', 'Dosage 2–5%'],
    packs: PACK_ADDITIVE,
    dosage: { en: 'Use 2% to 5% with existing hydraulic oil; higher for older systems. Dilute with oil before adding to the system.', zh: '按现有液压油的 2%–5% 添加；旧系统可加大比例。先用油稀释，再加入系统。' },
    apps: ['construction', 'industry', 'agri'], image: 'bottle-tl90-1l.webp', source: 'brochure',
    features: [
      { en: 'Heat inhibitors reduce heat build-up', zh: '抑热成分减少热量积聚' },
      { en: 'Prevents acidic attack on seals and hoses', zh: '防止酸性物质侵蚀油封与油管' },
      { en: 'Foam and air-bubble resistance avoids cavitation', zh: '抗泡沫与气泡，避免气蚀' },
      { en: 'Prevents gum, varnish and sludge; rust and corrosion inhibitors', zh: '防止胶质、漆膜与油泥生成，含防锈防腐成分' },
    ],
  },
  // ---------- 润滑脂 ----------
  {
    slug: 'tl-221', code: 'TL 221', brand: 'tl',
    category: 'grease',
    name: { en: 'High Temperature Multi-Purpose EP Grease', zh: '高温多用途极压润滑脂' },
    summary: {
      en: 'Super premium EP grease for industrial, automotive, heavy-duty fleet and farm equipment.',
      zh: '超级极压润滑脂，适用工业、汽车、重型车队与农业机械。',
    },
    specs: { nlgi: '2' },
    badges: ['NLGI 2', 'Extreme pressure', 'High temperature'], hot: true,
    packs: [{ en: '500 g cartridge', zh: '500 克装' }, PAIL_KG(20)],
    apps: ['industry', 'fleet', 'agri', 'construction'], image: 'pack-pail-20l-trusyn.webp', imagePack: PAIL_KG(20),
    source: 'brochure',
    features: [
      { en: 'Extreme shear stability at speeds above 3,000 rpm', zh: '转速 3,000 rpm 以上仍保持极佳剪切稳定性' },
      { en: 'Withstands high pressure, shock loads and water washout', zh: '耐高压、抗冲击负荷、抗水冲刷' },
      { en: 'Water resistant, rust preventing, non-melt', zh: '抗水、防锈、不熔化' },
    ],
  },
  {
    // TL 288：2026-10-14 说明书（docs/new/TL 288.pdf）；客户说是畅销货；说明书里没有产品实拍，
    // 2026-10-19 起与其余润滑脂统一用蓝桶实拍（TODO[客户待提供] 本品包装实拍图）
    slug: 'tl-288', code: 'TL 288', brand: 'tl',
    category: 'grease',
    name: { en: 'Heavy-Duty Wheel Bearing EP Grease', zh: '重负荷轮毂轴承极压润滑脂' },
    summary: {
      en: 'Heavy-duty, multi-purpose extreme-pressure grease for wheel bearings — runs cooler, lasts longer and stands up to severe, continuous impact in transport, quarries and timber.',
      zh: '重负荷多用途极压润滑脂，适用轮毂轴承——运转更凉、更耐用，耐受运输、采石与木材业的剧烈持续冲击。',
    },
    specs: { nlgi: '2' },
    badges: ['NLGI 2', 'Lithium complex', 'Drop point 290 °C'], hot: true,
    packs: [PAIL_KG(15)],
    apps: ['fleet', 'construction', 'industry', 'agri'], image: 'pack-pail-20l-trusyn.webp', source: 'brochure',
    features: [
      { en: 'Withstands high pressure and resists pounding out', zh: '耐高压，抗冲击挤出' },
      { en: 'Water and acid resistant; resists chemicals and hot-water washing', zh: '抗水、抗酸，耐化学品与热水冲洗' },
      { en: 'Non-conductive', zh: '不导电' },
      { en: '“PROTECTOR” anti-wear additive forms a molecular film on bearing surfaces', zh: '「PROTECTOR」抗磨添加剂在轴承表面形成分子润滑膜' },
      { en: 'Seals out dust, dirt, mud and water; suits high-speed bearings above 4,000 rpm', zh: '隔绝灰尘、泥沙与水分；适用 4,000 rpm 以上的高速轴承' },
      { en: 'Lithium-complex soap, dropping point above 290 °C, Timken OK load 80 lb', zh: '复合锂基，滴点 290 °C 以上，Timken OK 负荷 80 磅' },
    ],
  },
  {
    slug: 'lithium-grease', code: 'Lithium Grease', brand: 'tl',
    category: 'grease',
    name: { en: 'Lithium Grease', zh: '锂基润滑脂' },
    summary: {
      en: 'The most common grease type — general-purpose lubrication across a wide temperature range.',
      zh: '最常见的润滑脂类型——通用润滑，适用温度范围广。',
    },
    badges: ['General purpose'],
    // TODO[客户待提供] 型号、NLGI 等级与包装规格（页面上包装区块会自动隐藏）
    packs: [],
    apps: ['auto', 'industry', 'agri'], image: 'pack-pail-20l-trusyn.webp', source: 'website',
  },
  {
    slug: 'white-lithium-grease', code: 'White Lithium Grease', brand: 'tl',
    category: 'grease',
    name: { en: 'White Lithium Grease', zh: '白色锂基润滑脂' },
    summary: {
      en: 'Lithium grease with white additives for enhanced lubrication and protection — automotive and household use.',
      zh: '加入白色添加剂的锂基脂，润滑与保护更强，常用于汽车与家用场合。',
    },
    badges: ['Enhanced protection'],
    // TODO[客户待提供] 型号、NLGI 等级与包装规格（页面上包装区块会自动隐藏）
    packs: [],
    apps: ['auto', 'industry'], image: 'pack-pail-20l-trusyn.webp', source: 'website',
  },
  {
    slug: 'crystal-grease', code: 'Crystal Grease', brand: 'tl',
    category: 'grease',
    name: { en: 'Crystal Grease', zh: '水晶润滑脂' },
    summary: {
      en: 'Specialised grease formulated with clear or translucent base oils and additives.',
      zh: '特种润滑脂，采用透明或半透明基础油与添加剂调配。',
    },
    badges: ['Translucent base'],
    // TODO[客户待提供] 型号、NLGI 等级与包装规格（页面上包装区块会自动隐藏）
    packs: [],
    apps: ['auto', 'industry'], image: 'pack-pail-20l-trusyn.webp', source: 'website',
  },
  // ---------- 保养用品 ----------
  {
    slug: 'tl-10', code: 'TL 10', brand: 'tl',
    category: 'maintenance',
    name: { en: 'Water Cooling System Lubricant', zh: '水冷系统润滑剂' },
    summary: {
      en: 'Lubricates, cleans and prevents rusting in the water cooling system.',
      zh: '为水冷系统润滑、清洁并防锈。',
    },
    badges: ['25 ml : 20 L water', 'Anti-rust'],
    packs: [PACK_1L],
    dosage: {
      en: 'Use 25 ml of TL 10 to 20 litres of water. With the engine cold, drain and flush the radiator, add TL 10 to the radiator three-quarters filled with water, then run the engine while topping up. Do not fill past the FULL mark.',
      zh: '每 20 升水添加 25 毫升 TL 10。引擎冷却后打开水箱盖，放水并冲洗数次；在加至四分之三满水的水箱中加入 TL 10，启动引擎并补水，不要超过 FULL 刻度。',
    },
    apps: ['auto', 'fleet'], image: 'bottle-tl10-1l.webp', source: 'brochure',
    features: [
      { en: 'Prevents radiator corrosion; protects water pump and seals', zh: '防止水箱腐蚀，保护水泵与油封' },
      { en: 'Increases cooling system efficiency', zh: '提升冷却系统效率' },
      { en: 'Gives proper thermostat operation', zh: '确保节温器正常工作' },
      { en: 'Reduces maintenance cost and prolongs engine life', zh: '降低保养成本，延长引擎寿命' },
    ],
  },
];

export const BY_CATEGORY = (id: CategoryId) => PRODUCTS.filter((p) => p.category === id);
export const BY_APP = (id: AppId) => PRODUCTS.filter((p) => p.apps.includes(id));
export const bi = (v: Bi, lang: Lang) => v[lang];
