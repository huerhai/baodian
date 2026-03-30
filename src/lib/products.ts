export interface Product {
  id: string;
  name: string;
  company: string;
  coverage: string;
  term: string;
  premium: string;
  waiting: string;
  description: string;
  highlights?: string[];
  exclusions?: string[];
}

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "平安福满分重大疾病保险",
    company: "平安健康险",
    coverage: "120种重疾 + 60种轻症",
    term: "至70周岁",
    premium: "5000元/年",
    waiting: "90天",
    description: "满分类产品，面向中高端客户，提供全面的重大疾病保障",
    highlights: [
      "重疾120种，覆盖高发病种",
      "轻症最多可赔3次，每次30%保额",
      "含身故保障",
      "可附加恶性肿瘤多次赔付",
    ],
    exclusions: [
      "投保人对被保险人的故意伤害",
      "故意自伤、故意犯罪",
      "酒驾、无证驾驶",
      "战争、军事冲突、暴乱",
    ],
  },
  {
    id: "2",
    name: "太平洋金佑人生重大疾病保险",
    company: "太平洋保险",
    coverage: "100种重疾 + 50种轻症",
    term: "终身",
    premium: "6200元/年",
    waiting: "180天",
    description: "终身保障型产品，带分红功能，保额逐年递增",
    highlights: [
      "重疾100种",
      "轻症每次20%保额",
      "保额分红，逐年递增",
      "含全残保障",
    ],
    exclusions: [
      "投保人故意伤害被保险人",
      "被保险人故意犯罪",
      "精神和行为障碍",
      "遗传性疾病、先天性畸形",
    ],
  },
  {
    id: "3",
    name: "中国人寿康宁终身重大疾病保险",
    company: "中国人寿",
    coverage: "80种重疾 + 30种特定疾病",
    term: "终身",
    premium: "4800元/年",
    waiting: "180天",
    description: "老牌保险公司产品，性价比高，终身保障",
    highlights: [
      "重疾80种",
      "特定疾病额外给付",
      "终身保障",
      "现金价值高",
    ],
    exclusions: [
      "投保人对被保险人的故意杀害",
      "被保险人故意自伤",
      "被保险人主动吸食或注射毒品",
      "核爆炸、核辐射或核污染",
    ],
  },
  {
    id: "4",
    name: "新华健康无忧C款重大疾病保险",
    company: "新华保险",
    coverage: "110种重疾 + 55种轻症",
    term: "至70周岁/终身",
    premium: "5500元/年",
    waiting: "90天",
    description: "灵活保障期限，轻症保障全面，包含ECMO等高端医疗保障",
    highlights: [
      "重疾110种",
      "轻症55种，保障全面",
      "包含ECMO保障",
      "可选保障期限",
    ],
    exclusions: [
      "故意伤害、故意犯罪",
      "酒驾、无有效驾驶证",
      "感染艾滋病病毒",
      "遗传性疾病",
    ],
  },
  {
    id: "5",
    name: "友邦传世无忧重大疾病保险",
    company: "友邦保险",
    coverage: "130种重疾 + 65种轻症",
    term: "终身/至75周岁",
    premium: "7800元/年",
    waiting: "90天",
    description: "外资品牌，高端定位，全球通赔服务",
    highlights: [
      "重疾130种，行业领先",
      "轻症65种，覆盖全面",
      "全球通赔服务",
      "专属健康管理服务",
      "可附加赴美就医服务",
    ],
    exclusions: [
      "故意伤害、故意犯罪",
      "酒驾、药物驾驶",
      "感染艾滋病",
      "战争、暴动、核辐射",
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return mockProducts.find((p) => p.id === id);
}

export function getProductsByIds(ids: string[]): Product[] {
  return mockProducts.filter((p) => ids.includes(p.id));
}
