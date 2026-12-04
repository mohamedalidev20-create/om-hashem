export type Variant = {
  label: string;
  price: number | null;
};

export type MenuItem = {
  id: string;
  name: string;
  variants?: Variant[];
  price?: number | null;
  unavailable?: boolean;
  needsConfirmation?: boolean;
  description?: string;
};

export type Category = {
  id: string;
  name: string;
  addons?: string[];
  note?: string;
  items: MenuItem[];
};

export const menu: Category[] = [
  {
    id: "mahashi",
    name: "المحاشي",
    items: [
      {
        id: "mahashi-mix",
        name: "طبق محاشي مشكل / ورق عنب",
        variants: [
          { label: "ربع كيلو", price: 40 },
          { label: "نصف كيلو", price: 80 },
          { label: "كيلو", price: 160 },
        ],
      },
    ],
  },
  {
    id: "hawawshi",
    name: "الحواوشي",
    items: [
      { id: "hawawshi-regular", name: "رغيف حواوشي عادي", price: 25 },
      { id: "hawawshi-medium", name: "رغيف حواوشي وسط", price: 30 },
      { id: "hawawshi-special-kandouz", name: "رغيف حواوشي خصوصي كندوز", price: 50 },
      { id: "hawawshi-dani", name: "رغيف حواوشي ضاني", price: 60 },
    ],
  },
  {
    id: "sandwiches",
    name: "الساندوتشات",
    items: [
      { id: "sand-meat", name: "ساندوتش لحمة", price: 75 },
      { id: "sand-tarb", name: "ساندوتش طرب", price: 65 },
      { id: "sand-kofta-kandouz", name: "ساندوتش كفتة كندوز", price: 35 },
      { id: "sand-kofta-dani", name: "ساندوتش كفتة ضاني", price: 40 },
    ],
  },
  {
    id: "tagine-meat",
    name: "طواجن اللحوم",
    addons: ["أرز", "سلطة", "طحينة", "خضار", "خبز"],
    items: [
      {
        id: "tagine-small",
        name: "طاجن صغير",
        variants: [
          { label: "كندوز", price: 60 },
          { label: "ضاني", price: 70 },
        ],
      },
      {
        id: "tagine-medium",
        name: "طاجن وسط",
        variants: [
          { label: "كندوز", price: 110 },
          { label: "ضاني", price: 125 },
        ],
      },
      {
        id: "tagine-large",
        name: "طاجن كبير",
        variants: [
          { label: "كندوز", price: 165 },
          { label: "ضاني", price: 175 },
        ],
      },
      {
        id: "tagine-okawi",
        name: "طاجن عكاوى / فواكه السعادة",
        variants: [
          { label: "كندوز", price: 200 },
          { label: "ضاني", price: 225 },
        ],
      },
      {
        id: "tagine-head",
        name: "طاجن لحمة برأس والقلب السمين",
        variants: [
          { label: "كندوز", price: 400 },
          { label: "ضاني", price: 450 },
        ],
      },
    ],
  },
  {
    id: "tarb",
    name: "الطرب",
    addons: ["أرز", "سلطة", "طحينة", "خضار", "خبز"],
    items: [
      {
        id: "tarb-quarter",
        name: "ربع كيلو طرب",
        variants: [{ label: "كندوز", price: 110 }],
      },
      {
        id: "tarb-half",
        name: "نصف كيلو طرب",
        variants: [
          { label: "كندوز", price: 200 },
          { label: "ضاني", price: 400 },
        ],
      },
      {
        id: "tarb-kilo",
        name: "كيلو طرب",
        variants: [
          { label: "كندوز", price: 300 },
          { label: "ضاني", price: 800 },
        ],
      },
      { id: "tarb-tagine", name: "طاجن طرب", price: 600 },
    ],
  },
  {
    id: "grills",
    name: "مشاوى لحوم بلدي",
    addons: ["أرز", "سلطة", "طحينة", "خضار", "خبز"],
    items: [
      {
        id: "grill-eighth",
        name: "ثمن كيلو لحمة بلدي أو كباب",
        variants: [{ label: "كندوز", price: 110 }],
      },
      {
        id: "grill-quarter",
        name: "ربع كيلو ريش أو كباب",
        variants: [
          { label: "كندوز", price: 200 },
          { label: "ضاني", price: 400 },
        ],
      },
      {
        id: "grill-half",
        name: "نصف كيلو ريش أو كباب",
        variants: [
          { label: "كندوز", price: 400 },
          { label: "ضاني", price: 800 },
        ],
      },
    ],
  },
  {
    id: "kofta",
    name: "الكفتة",
    addons: ["أرز", "سلطة", "طحينة", "خضار", "خبز"],
    items: [
      {
        id: "kofta-eighth",
        name: "ثمن كيلو كفتة بلدي + سلطات",
        variants: [{ label: "كندوز", price: 60 }],
      },
      {
        id: "kofta-quarter",
        name: "ربع كيلو كفتة بلدي",
        variants: [
          { label: "كندوز", price: 110 },
          { label: "ضاني", price: 125 },
        ],
      },
      {
        id: "kofta-third",
        name: "ثلث كيلو كفتة بلدي",
        variants: [
          { label: "كندوز", price: 165 },
          { label: "ضاني", price: 175 },
        ],
      },
      {
        id: "kofta-half",
        name: "نصف كيلو كفتة بلدي",
        variants: [
          { label: "كندوز", price: 200 },
          { label: "ضاني", price: 225 },
        ],
      },
      {
        id: "kofta-kilo",
        name: "كيلو كفتة بلدي",
        variants: [
          { label: "كندوز", price: 400 },
          { label: "ضاني", price: 450 },
        ],
      },
    ],
  },
  {
    id: "mixed",
    name: "المشكلات",
    addons: ["أرز", "سلطة", "طحينة", "خضار", "خبز"],
    items: [
      {
        id: "mixed-quarter",
        name: "ربع كيلو لحمة + ثمن كيلو كفتة",
        variants: [{ label: "كندوز", price: 250 }],
      },
      {
        id: "mixed-half",
        name: "نصف كيلو لحمة + ربع كيلو كفتة مشكل",
        variants: [{ label: "كندوز", price: 330 }],
      },
      {
        id: "mixed-kilo",
        name: "كيلو مشكل",
        variants: [{ label: "كندوز", price: 660 }],
      },
    ],
  },
  {
    id: "friends-platter",
    name: "صينية الأصدقاء",
    items: [
      {
        id: "friends-platter",
        name: "صينية الأصدقاء (ربع لحمة + ربع كفتة + نصف فرخة)",
        price: 500,
      },
    ],
  },
  {
    id: "mixes",
    name: "المكسات",
    addons: ["أرز", "سلطة", "طحينة", "خضار", "خبز"],
    items: [
      {
        id: "mix-q-eighth-kandouz",
        name: "ربع مشوي + ثمن كفتة كندوز",
        variants: [
          { label: "ورك", price: 140 },
          { label: "صدر", price: 150 },
        ],
      },
      {
        id: "mix-q-half-dani",
        name: "ربع مشوي + نصف كفتة ضاني",
        variants: [
          { label: "ورك", price: 150 },
          { label: "صدر", price: 160 },
        ],
        needsConfirmation: true,
      },
      {
        id: "mix-q-eighth-dani",
        name: "ربع مشوي + ثمن كفتة ضاني",
        variants: [
          { label: "ورك", price: 150 },
          { label: "صدر", price: 160 },
        ],
      },
      {
        id: "mix-q-quarter-kandouz",
        name: "ربع مشوي + ربع كفتة كندوز",
        variants: [
          { label: "ورك", price: 160 },
          { label: "صدر", price: 170 },
        ],
      },
      {
        id: "mix-q-quarter-dani",
        name: "ربع مشوي + ربع كفتة ضاني",
        variants: [
          { label: "ورك", price: 190 },
          { label: "صدر", price: 200 },
        ],
      },
      {
        id: "mix-q-quarter-tarb",
        name: "ربع مشوي + ربع كفتة طرب",
        variants: [
          { label: "ورك", price: 200 },
          { label: "صدر", price: 210 },
        ],
      },
      {
        id: "mix-half-quarter-kandouz",
        name: "نصف مشوي + ربع كفتة كندوز",
        variants: [{ label: "ورك", price: 225 }],
      },
      {
        id: "mix-half-quarter-dani",
        name: "نصف مشوي + ربع كفتة ضاني",
        variants: [{ label: "ورك", price: 235 }],
      },
      {
        id: "mix-half-eighth-dani",
        name: "نصف مشوي + ثمن كفتة ضاني",
        variants: [{ label: "ورك", price: 135 }],
      },
      {
        id: "mix-half-chicken-eighth-dani",
        name: "نصف فرخة + ثمن كفتة ضاني",
        variants: [{ label: "ورك", price: 150 }],
      },
      {
        id: "mix-broast-eighth-kandouz",
        name: "1 قطعة بروست + ثمن كفتة كندوز",
        variants: [{ label: "ورك", price: 180 }],
      },
    ],
  },
  {
    id: "offers",
    name: "عروض صواني أم هاشم",
    note: "عروض طوال الشهر",
    items: [
      {
        id: "offer-1",
        name: "رغيف لحمة بلدي + ربع كيلو طرب + نصف فرخة",
        price: 850,
        needsConfirmation: true,
      },
      {
        id: "offer-2",
        name: "نصف كيلو لحمة بلدي + نصف كيلو طرب + نصف فرخة",
        price: 1650,
      },
      {
        id: "offer-3",
        name: "كيلو لحمة بلدي + كيلو كفتة بلدي + فرخة + كيلو وربع محشي",
        price: 2450,
      },
      {
        id: "offer-4",
        name: "كيلو وربع لحمة بلدي + فرخة + ورقة لحم + كيلو محشي",
        price: 3250,
      },
    ],
  },
  {
    id: "chicken",
    name: "الفراخ (شواية أو شيش أو تكة)",
    addons: ["أرز", "سلطة", "طحينة", "خضار", "خبز", "بطاطس", "كاتشب"],
    note: "يضاف من 5 إلى 10 جنيهات لتبديل الأرز (مندي أو مبهر)، ويضاف من 5 إلى 10 جنيهات ليصبح ليزمي.",
    items: [
      { id: "chicken-quarter-breast", name: "ربع صدر (إن وجد)", price: 90 },
      { id: "chicken-quarter-leg", name: "ربع ورك", price: 100 },
      { id: "chicken-half", name: "نصف فرخة", price: 175 },
      { id: "chicken-full-grilled", name: "فرخة مشوية كاملة", price: 350 },
      { id: "chicken-full-no-addons", name: "فرخة كاملة (بدون إضافات)", price: 300 },
      {
        id: "chicken-full-kofta",
        name: "فرخة كاملة + ربع كيلو كفتة",
        price: 280,
        needsConfirmation: true,
      },
    ],
  },
  {
    id: "broast",
    name: "وجبات البروست",
    addons: ["أرز", "سلطة", "بطاطس", "كاتشب", "خبز"],
    items: [
      { id: "broast-1", name: "وجبة 1 قطعة", price: 100 },
      { id: "broast-2", name: "وجبة 2 قطعة", price: 130 },
      { id: "broast-3", name: "وجبة 3 قطع", price: 190 },
      { id: "broast-4", name: "وجبة 4 قطع", price: 255 },
      { id: "broast-6", name: "وجبة 6 قطع", price: 390 },
      { id: "broast-8", name: "وجبة عائلي 8 قطع", price: 500 },
      { id: "broast-12", name: "وجبة عائلي 12 قطعة", price: 750 },
      { id: "broast-16", name: "وجبة عائلي 16 قطعة", price: 1000 },
    ],
  },
  {
    id: "sides",
    name: "السلطات والإضافات",
    items: [
      {
        id: "side-coleslaw",
        name: "كول سلو",
        variants: [
          { label: "صغير", price: 10 },
          { label: "وسط", price: 15 },
          { label: "كبير", price: 20 },
        ],
      },
      {
        id: "side-turkey",
        name: "سلطة تركي",
        variants: [
          { label: "صغير", price: 10 },
          { label: "وسط", price: 15 },
          { label: "كبير", price: 20 },
        ],
      },
      {
        id: "side-toumeya",
        name: "ثومية",
        variants: [
          { label: "صغير", price: 10 },
          { label: "وسط", price: 15 },
          { label: "كبير", price: 20 },
        ],
      },
      {
        id: "side-fries",
        name: "بطاطس",
        variants: [
          { label: "صغير", price: 20 },
          { label: "وسط", price: 40 },
          { label: "كبير", price: 60 },
        ],
      },
    ],
  },
];

export const getCategoryById = (id: string) =>
  menu.find((c) => c.id === id);

export const getAllItems = () =>
  menu.flatMap((c) =>
    c.items.map((i) => ({ ...i, category: c.name, categoryId: c.id }))
  );
