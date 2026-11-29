/* eslint-disable @typescript-eslint/no-explicit-any */
// Seed dữ liệu mẫu từ nội dung đang hard-code (src/data/*, components).
// Chạy: npm run seed  (idempotent – chạy lại nhiều lần không tạo trùng).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getPayload, type Payload } from 'payload';
import config from '../../payload.config';
import { HOURS, HOURS_TEXT, MEGA, NAV, SITE, slug as toSlug } from '../../data/site';
import { COLLECTIONS, HERO_PICKS, JOURNAL, PRODUCTS, PRODUCT_TABS, SPACES, STYLES } from '../../data/home';
import { paragraphs } from './lexical';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const IMAGES_DIR = path.resolve(dirname, '../../../public/images');

// Mọi lệnh đều bỏ qua access control và không ghi audit log.
const OPTS = { overrideAccess: true, context: { skipAudit: true } } as const;

type ID = number | string;
type Stats = Record<string, { created: number; updated: number }>;
const stats: Stats = {};
const track = (key: string, op: 'created' | 'updated') => {
  stats[key] ??= { created: 0, updated: 0 };
  stats[key][op]++;
};

// Tìm theo một trường duy nhất; có thì cập nhật, chưa có thì tạo.
async function upsert(
  payload: Payload,
  collection: string,
  field: string,
  value: string,
  data: Record<string, any>,
  extra: { trash?: boolean; draft?: boolean } = {},
): Promise<any> {
  const found = await payload.find({
    collection: collection as any,
    where: { [field]: { equals: value } },
    limit: 1,
    depth: 0,
    locale: 'vi',
    ...(extra.trash ? { trash: true } : {}),
    ...OPTS,
  });
  const existing = found.docs[0] as any;
  if (existing) {
    const doc = await payload.update({
      collection: collection as any,
      id: existing.id,
      data: extra.trash && existing.deletedAt ? { ...data, deletedAt: null } : data,
      locale: 'vi',
      depth: 0,
      ...(extra.trash ? { trash: true } : {}),
      ...OPTS,
    } as any);
    track(collection, 'updated');
    return doc;
  }
  const doc = await payload.create({ collection: collection as any, data, locale: 'vi', depth: 0, ...OPTS } as any);
  track(collection, 'created');
  return doc;
}

// ---------- 1. Users ----------
async function seedUsers(payload: Payload) {
  const users = [
    { email: 'admin@linhfurniture.local', password: 'admin123', name: 'Admin', roles: ['admin'] },
    { email: 'sale@linhfurniture.local', password: 'sale123', name: 'Nhân viên Sale', roles: ['sale'] },
  ];
  const out: Record<string, ID> = {};
  for (const u of users) {
    const found = await payload.find({ collection: 'users', where: { email: { equals: u.email } }, limit: 1, depth: 0, ...OPTS });
    const existing = found.docs[0] as any;
    let doc: any;
    if (existing) {
      // Không đặt lại mật khẩu nếu user đã tồn tại (giữ mật khẩu người dùng đã đổi).
      doc = await payload.update({ collection: 'users', id: existing.id, data: { name: u.name, roles: u.roles } as any, depth: 0, ...OPTS });
      track('users', 'updated');
    } else {
      doc = await payload.create({ collection: 'users', data: u as any, depth: 0, ...OPTS });
      track('users', 'created');
    }
    out[u.roles[0]] = doc.id;
  }
  return out as { admin: ID; sale: ID };
}

// ---------- 2. Media ----------
function buildAltMap() {
  const alts = new Map<string, string>();
  const add = (img: string | undefined, alt: string | undefined) => {
    if (!img || !alt) return;
    const file = path.basename(img);
    if (!alts.has(file)) alts.set(file, alt);
  };
  PRODUCTS.forEach((p) => add(p.img, p.alt || p.name));
  HERO_PICKS.forEach((p) => add(p.img, p.alt));
  add(COLLECTIONS.main.img, COLLECTIONS.main.alt);
  COLLECTIONS.small.forEach((c) => add(c.img, c.alt));
  STYLES.forEach((s) => add(s.img, s.alt));
  SPACES.forEach((s) => add(s.img, s.alt));
  add(JOURNAL.main.img, JOURNAL.main.alt);
  JOURNAL.side.forEach((j) => add(j.img, j.alt));
  MEGA.forEach((m) => add(m.img, `${m.title} – ${SITE.name}`));
  add('/images/logo.png', SITE.name);
  add('/images/hero.webp', "Không gian nội thất gỗ Đông Dương tại showroom Linh's Furniture Thảo Điền");
  return alts;
}

async function seedMedia(payload: Payload) {
  const alts = buildAltMap();
  const files = fs
    .readdirSync(IMAGES_DIR)
    .filter((f) => /\.(webp|png)$/i.test(f))
    .sort();
  const byFile = new Map<string, ID>();
  for (const file of files) {
    const alt = alts.get(file) || file.replace(/\.[^.]+$/, '');
    const found = await payload.find({ collection: 'media', where: { filename: { equals: file } }, limit: 1, depth: 0, ...OPTS });
    const existing = found.docs[0] as any;
    if (existing) {
      if (existing.alt !== alt) {
        await payload.update({ collection: 'media', id: existing.id, data: { alt }, locale: 'vi', depth: 0, ...OPTS });
      }
      track('media', 'updated');
      byFile.set(file, existing.id);
      continue;
    }
    const doc = await payload.create({
      collection: 'media',
      filePath: path.join(IMAGES_DIR, file),
      data: { alt },
      locale: 'vi',
      depth: 0,
      ...OPTS,
    });
    track('media', 'created');
    byFile.set(file, doc.id);
  }
  return (img?: string): ID | undefined => (img ? byFile.get(path.basename(img)) : undefined);
}

// ---------- 3. Categories ----------
async function seedCategories(payload: Payload, media: (img?: string) => ID | undefined) {
  const bySlug = new Map<string, ID>();
  const childSlug = new Map<string, string>(); // `${parentTitle}/${itemLabel}` -> slug
  const used = new Set<string>(MEGA.map((m) => m.href.replace(/^\//, '')));
  for (const [i, room] of MEGA.entries()) {
    const parentSlug = room.href.replace(/^\//, '');
    const parent = await upsert(payload, 'categories', 'slug', parentSlug, {
      title: room.title,
      slug: parentSlug,
      image: media(room.img) ?? null,
      order: i,
      showInMegaMenu: true,
      parent: null,
    });
    bySlug.set(parentSlug, parent.id);
    for (const [j, item] of room.items.entries()) {
      let s = toSlug(item);
      if (used.has(s) && !childSlug.has(`${room.title}/${item}`)) s = `${parentSlug}-${s}`;
      used.add(s);
      childSlug.set(`${room.title}/${item}`, s);
      const child = await upsert(payload, 'categories', 'slug', s, {
        title: item,
        slug: s,
        parent: parent.id,
        order: j,
        showInMegaMenu: true,
      });
      bySlug.set(s, child.id);
    }
  }
  const childOf = (roomTitle: string, item: string) => childSlug.get(`${roomTitle}/${item}`);
  return { bySlug, childOf };
}

// ---------- 4. Products ----------
const AVAILABILITY: Record<string, string> = {
  'Có sẵn tại showroom': 'in-stock',
  'Mới về': 'new',
  'Nhận đặt làm': 'made-to-order',
};

// Danh mục gợi ý cho từng mã (phòng, mục con).
const PRODUCT_CATEGORIES: Record<string, Array<[string, string?]>> = {
  C815C: [['Phòng ngủ']],
  C440: [['Phòng khách', 'Bàn cafe']],
  C852: [['Phòng ăn', 'Bàn ăn']],
  C851: [['Phòng ăn', 'Bàn ăn']],
  C819: [['Tủ sơn màu & bàn thờ', 'Tủ sơn màu']],
  C753F: [['Tủ sơn màu & bàn thờ', 'Bàn thờ đứng']],
  C806: [['Phòng làm việc', 'Bàn làm việc']],
  C753H: [['Tủ sơn màu & bàn thờ', 'Bàn thờ đứng']],
};

const PRODUCT_EN: Record<string, { name: string; material: string }> = {
  C815C: { name: 'Three-door wooden cabinet with brass handles', material: 'Solid wood, brass handles' },
  C440: { name: 'Square coffee table with lower shelf', material: 'Solid wood, dark brown' },
  C852: { name: 'Dining table with angled legs', material: 'Solid wood, dark brown' },
};

async function seedProducts(
  payload: Payload,
  media: (img?: string) => ID | undefined,
  cats: Awaited<ReturnType<typeof seedCategories>>,
) {
  const byLetter = new Map<string, ID>();
  const byCode = new Map<string, ID>();
  for (const [i, p] of PRODUCTS.entries()) {
    const productSlug = p.href.split('/').filter(Boolean).pop()!;
    const categories = (PRODUCT_CATEGORIES[p.code] || [])
      .map(([room, item]) => {
        const roomSlug = MEGA.find((m) => m.title === room)?.href.replace(/^\//, '');
        const s = item ? cats.childOf(room, item) : roomSlug;
        return s ? cats.bySlug.get(s) : undefined;
      })
      .filter((v): v is ID => v !== undefined);
    const doc = await upsert(
      payload,
      'products',
      'code',
      p.code,
      {
        code: p.code,
        name: p.name,
        slug: productSlug,
        material: p.material,
        availability: AVAILABILITY[p.status] || 'in-stock',
        featuredImage: media(p.img) ?? null,
        categories,
        featured: true,
        sortOrder: i,
        _status: 'published',
      },
      { trash: true },
    );
    const en = PRODUCT_EN[p.code];
    if (en) {
      await payload.update({
        collection: 'products',
        id: doc.id,
        locale: 'en',
        data: { name: en.name, material: en.material, slug: productSlug, _status: 'published' } as any,
        depth: 0,
        ...OPTS,
      });
    }
    byLetter.set(p.id, doc.id);
    byCode.set(p.code, doc.id);
  }
  return { byLetter, byCode };
}

// ---------- 5. Product collections ----------
async function seedCollections(payload: Payload, media: (img?: string) => ID | undefined, byCode: Map<string, ID>) {
  const items = [
    {
      ...COLLECTIONS.main,
      featured: true,
      products: [] as string[],
      description: 'Giường gỗ tự nhiên phong cách Đông Dương: gỗ trầm màu, đường chạm tiết chế, may mền gối nhung đi kèm theo kích thước.',
    },
    {
      ...COLLECTIONS.small[0],
      featured: true,
      products: ['C819'],
      description: 'Tủ gỗ sơn màu làm điểm nhấn cho phòng khách, phòng ngủ – nhận sơn theo màu yêu cầu.',
    },
    {
      ...COLLECTIONS.small[1],
      featured: true,
      products: [] as string[],
      description: 'Mền gối nhung may theo kích thước giường, phối màu ấm cùng nội thất gỗ.',
    },
  ];
  const out: ID[] = [];
  for (const c of items) {
    const s = toSlug(c.name);
    const doc = await upsert(
      payload,
      'product-collections',
      'slug',
      s,
      {
        title: c.name,
        slug: s,
        kicker: c.kicker,
        description: paragraphs([c.description]),
        coverImage: media(c.img) ?? null,
        products: c.products.map((code) => byCode.get(code)).filter(Boolean),
        featured: c.featured,
        _status: 'published',
      },
      { trash: true },
    );
    out.push(doc.id);
  }
  return out;
}

// ---------- 6. Posts ----------
const POST_BODY: Record<string, string[]> = {
  'phong-ngu-dong-duong': [
    'Phòng ngủ phong cách Đông Dương trong căn hộ hai phòng ngủ cần sự tiết chế: một chiếc giường gỗ trầm màu làm trung tâm, tủ đầu giường gọn và ánh sáng vàng ấm.',
    'Chọn giường có tỉ lệ vừa với diện tích phòng, ưu tiên chân cao để không gian thoáng. Tủ đầu giường tay nắm đồng giúp tổng thể ấm mà không nặng nề.',
    'Ghé showroom 67 Xuân Thủy, Thảo Điền để xem trực tiếp màu gỗ và đặt làm theo kích thước căn hộ của bạn.',
  ],
  'goi-nhung-giuong-go': [
    'Gối nhung là cách nhanh nhất để làm ấm một chiếc giường gỗ. Màu rêu, nâu đất hay đỏ gạch đều hợp với tông gỗ trầm.',
    'Nguyên tắc đơn giản: một màu chủ đạo, một màu nhấn, và giữ chất liệu đồng nhất để tổng thể không rối.',
  ],
  'chon-mau-tu-son': [
    'Tủ sơn màu là điểm nhấn mạnh trong phòng khách. Cam đỏ hợp với tường sáng và sàn gỗ; xanh rêu hợp với không gian nhiều cây xanh.',
    "Linh's Furniture nhận sơn tủ theo màu yêu cầu – mang mẫu màu tới showroom để được tư vấn trực tiếp.",
  ],
};

async function seedPosts(payload: Payload, media: (img?: string) => ID | undefined, authorId: ID) {
  const all = [
    { ...JOURNAL.main, cutout: false },
    ...JOURNAL.side.map((s) => ({ ...s, desc: undefined as string | undefined })),
  ];
  const out: ID[] = [];
  const base = Date.UTC(2025, 0, 15, 2, 0, 0);
  for (const [i, j] of all.entries()) {
    const s = j.href.split('/').filter(Boolean).pop()!;
    const doc = await upsert(
      payload,
      'posts',
      'slug',
      s,
      {
        title: j.title,
        slug: s,
        category: j.cat,
        excerpt: j.desc || j.title,
        coverImage: media(j.img) ?? null,
        coverCutout: Boolean(j.cutout),
        content: paragraphs(POST_BODY[s] || [j.desc || j.title]),
        author: authorId,
        publishedAt: new Date(base - i * 7 * 24 * 3600 * 1000).toISOString(),
        _status: 'published',
      },
      { trash: true },
    );
    out.push(doc.id);
  }
  return out;
}

// ---------- 7. Globals ----------
async function updateGlobal(payload: Payload, slug: string, data: Record<string, any>) {
  await payload.updateGlobal({ slug: slug as any, data, locale: 'vi', depth: 0, ...OPTS } as any);
  track(`global:${slug}`, 'updated');
}

async function seedGlobals(
  payload: Payload,
  ctx: {
    media: (img?: string) => ID | undefined;
    cats: Awaited<ReturnType<typeof seedCategories>>;
    products: Awaited<ReturnType<typeof seedProducts>>;
    collections: ID[];
    posts: ID[];
  },
) {
  const { media, cats, products, collections, posts } = ctx;

  await updateGlobal(payload, 'site-settings', {
    name: SITE.name,
    company: SITE.company,
    taxId: SITE.taxId,
    promo: SITE.promo,
    phone: SITE.phone,
    phoneDisplay: SITE.phoneDisplay,
    email: SITE.email,
    zalo: SITE.zalo,
    facebook: SITE.facebook,
    instagram: SITE.instagram,
    address: SITE.address,
    addressShort: SITE.addressShort,
    maps: SITE.maps,
    geo: { lat: SITE.geo.lat, lng: SITE.geo.lng },
    openingHours: [1, 2, 3, 4, 5, 6, 0].map((d) => {
      const h = HOURS[d];
      return { dayOfWeek: String(d), open: h?.open ?? null, close: h?.close ?? null, closed: !h };
    }),
    hoursText: HOURS_TEXT,
    notificationEmails: [{ email: SITE.email }],
  });

  await updateGlobal(payload, 'navigation', {
    mainNav: NAV.map((n) => ({ label: n.label, href: n.href })),
    megaMenu: MEGA.map((m) => ({
      title: m.title,
      href: m.href,
      image: media(m.img) ?? null,
      items: m.items.map((item) => ({ label: item, href: `${m.href}/${toSlug(item)}` })),
    })),
  });

  await updateGlobal(payload, 'footer', {
    about: 'Nội thất gỗ phong cách Đông Dương, có sẵn và đặt làm theo yêu cầu. Thảo Điền, từ 2016.',
    columns: [
      {
        title: 'Sản phẩm',
        links: [
          ['Phòng khách', '/phong-khach'],
          ['Phòng ăn', '/phong-an'],
          ['Phòng ngủ', '/phong-ngu'],
          ['Phòng làm việc', '/phong-lam-viec'],
          ['Tủ sơn màu', '/tu-son-mau'],
          ['Bàn thờ', '/ban-tho'],
          ['Mền gối nhung', '/men-goi-nhung'],
        ].map(([label, href]) => ({ label, href })),
      },
      {
        title: "Về Linh's & hỗ trợ",
        links: [
          ['Về chúng tôi', '/ve-chung-toi'],
          ['Liên hệ', '/lien-he'],
          ['Chính sách mua hàng', '/chinh-sach/mua-hang'],
          ['Giao hàng & lắp đặt', '/chinh-sach/giao-hang'],
          ['Đổi trả & bảo hành', '/chinh-sach/doi-tra-bao-hanh'],
          ['Bảo mật dữ liệu', '/chinh-sach/bao-mat'],
        ].map(([label, href]) => ({ label, href })),
      },
    ],
    copyright: `${SITE.company} · MST ${SITE.taxId} · © 2016 – {year} ${SITE.name}`,
    socialLinks: [
      { platform: 'facebook', url: SITE.facebook, label: "Facebook Linh's Furniture" },
      { platform: 'instagram', url: SITE.instagram, label: 'Instagram linhfurniture67' },
      { platform: 'zalo', url: SITE.zalo, label: 'Zalo' },
    ],
  });

  const p = (letter: string) => products.byLetter.get(letter);
  const styleHref = (name: string) =>
    `/phong-cach/${name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/\s+/g, '-')}`;
  const spaceCategory = (href: string) => cats.bySlug.get(href.replace(/^\//, '')) ?? null;
  const [mainCol, ...smallCols] = collections;

  const layout = [
    {
      blockType: 'hero',
      kicker: 'Nội thất gỗ · Thảo Điền, Quận 2 từ 2016',
      heading: 'Nội thất gỗ mang *hồn Đông Dương*',
      subheading:
        'Gỗ trầm màu, tay nắm đồng, đường chạm mềm – làm ra để sống cùng bạn nhiều năm. Showroom tại 67 Xuân Thủy, Thảo Điền, Quận 2.',
      backgroundImage: media('hero.webp') ?? null,
      slides: [
        { img: 'cafe727.webp', alt: 'Không gian phòng khách nội thất gỗ Đông Dương' },
        { img: 'bed.webp', alt: 'Phòng ngủ gỗ tự nhiên tại showroom Thảo Điền' },
        { img: 'ban851.webp', alt: "Bộ bàn ăn gỗ tự nhiên Linh's Furniture" },
      ]
        .filter((s) => media(s.img))
        .map((s) => ({ image: media(s.img), alt: s.alt })),
      buttons: [
        { action: 'link', label: 'Khám phá bộ sưu tập', href: '#bo-suu-tap', style: 'primary' },
        { action: 'booking', label: 'Đặt lịch xem showroom', style: 'text' },
      ],
      picksHeading: 'Sản phẩm nổi bật',
      picks: HERO_PICKS.map((h) => products.byCode.get(h.code)).filter(Boolean),
    },
    {
      blockType: 'featuredCollections',
      anchor: 'bo-suu-tap',
      kicker: 'Bộ sưu tập',
      heading: 'Bộ sưu tập nổi bật',
      intro: 'Mỗi bộ sưu tập là một cách sống: chọn một bộ, xem trọn những món đi cùng nhau.',
      mainLinkLabel: 'Khám phá bộ sưu tập',
      main: {
        source: 'collection',
        collection: mainCol,
        title: COLLECTIONS.main.name,
        kicker: COLLECTIONS.main.kicker,
        image: media(COLLECTIONS.main.img) ?? null,
        alt: COLLECTIONS.main.alt,
        href: COLLECTIONS.main.href,
        cutout: false,
      },
      small: COLLECTIONS.small.map((c, i) => ({
        source: 'collection',
        collection: smallCols[i],
        title: c.name,
        kicker: c.kicker,
        image: media(c.img) ?? null,
        alt: c.alt,
        href: c.href,
        cutout: c.cutout,
        imagePosition: c.pos,
      })),
    },
    {
      blockType: 'styles',
      kicker: 'Phong cách nội thất',
      heading: 'Bạn thuộc về *phong cách* nào?',
      intro: 'Chọn một phong cách để xem không gian mẫu và những sản phẩm được dùng trong đó.',
      items: STYLES.map((s) => ({ name: s.name, desc: s.desc, image: media(s.img) ?? null, alt: s.alt, href: styleHref(s.name) })),
    },
    {
      blockType: 'spaces',
      kicker: 'Không gian',
      heading: 'Khám phá không gian',
      viewAll: { label: 'Tất cả sản phẩm', href: '/san-pham', newTab: false },
      items: SPACES.map((s) => ({
        category: spaceCategory(s.href),
        name: s.name,
        href: s.href,
        image: media(s.img) ?? null,
        alt: s.alt,
        cutout: s.cutout,
      })),
    },
    {
      blockType: 'featuredProducts',
      heading: 'Sản phẩm nổi bật',
      viewAll: { label: 'Xem tất cả', href: '/san-pham', newTab: false },
      tabs: PRODUCT_TABS.map((t) => ({ label: t.label, products: t.order.split('').map(p).filter(Boolean) })),
    },
    {
      blockType: 'journal',
      kicker: 'Cảm hứng',
      heading: 'Không gian sống',
      viewAll: { label: 'Tất cả bài viết', href: '/cam-hung', newTab: false },
      posts,
    },
    {
      blockType: 'brandStory',
      kicker: "Về Linh's Furniture",
      heading: 'Giữ nét đẹp nhà Việt xưa, *vừa vặn* căn hộ hôm nay',
      text: "Từ năm 2016 ở Thảo Điền, Quận 2, Linh's theo đuổi một thẩm mỹ: gỗ trầm, đường chạm tiết chế, tay nắm đồng ấm. Mỗi món đồ được làm để dùng lâu, và có thể làm lại theo đúng kích thước nhà bạn.",
      facts: [
        { value: '2016', label: 'Bắt đầu ở Thảo Điền' },
        { value: 'Gỗ tự nhiên', label: 'Ghi rõ trên từng sản phẩm' },
        { value: 'Theo yêu cầu', label: 'Đổi kích thước, màu gỗ' },
      ],
      link: { label: 'Câu chuyện của chúng tôi', href: '/ve-chung-toi', newTab: false },
    },
  ];

  await updateGlobal(payload, 'homepage', {
    layout,
    seo: {
      title: "Nội thất gỗ Đông Dương Quận 2 | Showroom Thảo Điền | Linh's Furniture",
      description:
        'Showroom nội thất gỗ tự nhiên tại 67 Xuân Thủy, Thảo Điền, Quận 2 TP.HCM. Giường, tủ, bàn ăn, bàn thờ phong cách Đông Dương – có sẵn và đặt làm theo kích thước từ 2016.',
      image: media('hero.webp') ?? null,
    },
    _status: 'published',
  });
}

// ---------- 8. Leads & appointment (chỉ khi chưa có lead nào) ----------
async function seedLeads(payload: Payload, saleId: ID, byCode: Map<string, ID>) {
  const { totalDocs } = await payload.count({ collection: 'leads', ...OPTS });
  if (totalDocs > 0) {
    console.log(`  leads: đã có ${totalDocs} lead – bỏ qua dữ liệu mẫu`);
    return;
  }
  const lead1 = await payload.create({
    collection: 'leads',
    data: {
      type: 'showroom-booking',
      name: 'Nguyễn Thị Mai',
      phone: '0901234567',
      email: 'mai.nguyen@example.com',
      message: 'Muốn xem bàn ăn chân xéo và tư vấn kích thước cho căn hộ 2 phòng ngủ.',
      product: byCode.get('C852'),
      preferredTime: '10:00',
      preferredDate: new Date(Date.now() + 3 * 24 * 3600 * 1000).toISOString(),
      source: 'website',
      status: 'booked',
      assignedTo: saleId,
      notes: [{ note: 'Đã gọi xác nhận lịch hẹn, khách quan tâm gỗ căm xe.' }],
    } as any,
    depth: 0,
    ...OPTS,
  });
  track('leads', 'created');
  await payload.create({
    collection: 'leads',
    data: {
      type: 'quote',
      name: 'Trần Văn Hùng',
      phone: '0912345678',
      message: 'Báo giá tủ sơn màu 4 cánh, màu xanh rêu.',
      product: byCode.get('C819'),
      productText: 'Tủ sơn màu C819 (xanh rêu)',
      source: 'zalo',
      status: 'new',
    } as any,
    depth: 0,
    ...OPTS,
  });
  track('leads', 'created');

  const at = new Date(Date.now() + 3 * 24 * 3600 * 1000);
  at.setUTCHours(3, 0, 0, 0); // 10:00 giờ Việt Nam
  await payload.create({
    collection: 'appointments',
    data: {
      lead: lead1.id,
      customerName: 'Nguyễn Thị Mai',
      phone: '0901234567',
      scheduledAt: at.toISOString(),
      product: byCode.get('C852'),
      status: 'confirmed',
      assignedTo: saleId,
      note: 'Khách đến xem bàn ăn C852 tại showroom.',
    } as any,
    depth: 0,
    ...OPTS,
  });
  track('appointments', 'created');
}

async function run() {
  const payload = await getPayload({ config });
  console.log('Seeding...');
  const users = await seedUsers(payload);
  console.log('  ✓ users');
  const media = await seedMedia(payload);
  console.log('  ✓ media');
  const cats = await seedCategories(payload, media);
  console.log('  ✓ categories');
  const products = await seedProducts(payload, media, cats);
  console.log('  ✓ products');
  const collections = await seedCollections(payload, media, products.byCode);
  console.log('  ✓ product-collections');
  const posts = await seedPosts(payload, media, users.admin);
  console.log('  ✓ posts');
  await seedGlobals(payload, { media, cats, products, collections, posts });
  console.log('  ✓ globals');
  await seedLeads(payload, users.sale, products.byCode);
  console.log('  ✓ leads/appointments');

  console.log('\nKết quả:');
  for (const [k, v] of Object.entries(stats)) console.log(`  ${k.padEnd(24)} created ${v.created}, updated ${v.updated}`);
}

try {
  await run();
  console.log('\nSeed xong.');
  process.exit(0);
} catch (err) {
  console.error('Seed lỗi:', err);
  process.exit(1);
}
