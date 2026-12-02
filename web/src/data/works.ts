// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const WORKS_EN: WorksLang = {
  title: 'Works',
  closeLabel: 'Back',
  openLabel: 'Explore',
  hint: 'Keep scrolling',
  awardsLabel: 'Recognition',
  visitLabel: 'Visit',
  detailPlaceholder: 'Case study coming soon.',
  phImageLabel: 'Image / Video',
  phButtonLabel: 'Link',
  countLabel: (n) => `${n} ${n === 1 ? 'project' : 'projects'}`,
  sections: [
    {
      id: 'ai',
      no: '01',
      title: 'AI Products',
      tagline: 'SensAI · 2025 – now',
      items: [
        {
          name: 'SensAI: AI career advisor for students',
          meta: 'Product lead · UX · Built & shipped',
          tags: ['LLM pipeline', 'Live school pilot', 'Next.js'],
          slug: 'sensai',
        },
      ],
      footer: 'Next.js · React · TypeScript · Vercel · O*NET API · Figma',
    },
    {
      id: 'space',
      no: '02',
      title: 'Space & AR',
      tagline: 'NASA SUITS · 2024 – 2025',
      items: [
        {
          name: 'NASA SUITS: AR spacesuit & rover interfaces',
          meta: 'UX lead · 9 usability tests',
          tags: ['+25% adoption', 'Johnson Space Center'],
          slug: 'nasa-suits',
        },
      ],
      awards: ['Evaluated at NASA Johnson Space Center'],
      footer: 'Figma · IBM Enterprise Design Thinking · AR prototyping',
    },
    {
      id: 'data',
      no: '03',
      title: 'Data & Dashboards',
      tagline: 'Kansas SBDC · 2024',
      items: [
        {
          name: 'Kansas SBDC: leadership analytics dashboard',
          meta: 'Product & data design',
          tags: ['KPIs', 'Data visualization'],
          slug: 'ksbdc-dashboard',
        },
      ],
      footer: 'KPI definition · Dashboards · Excel · SQL',
    },
    {
      id: 'research',
      no: '04',
      title: 'Design Research',
      tagline: 'Wichita Heat Island · 2024',
      items: [
        {
          name: 'Wichita Heat Island: urban design study',
          meta: 'Research lead',
          tags: ['Field research', 'Storyboards'],
          slug: 'heat-island',
        },
      ],
      footer: 'Interviews · Storyboarding · Mockups · Executive presentations',
    },
  ],
}

// English only: both keys share one copy.
export const WORKS: Record<'zh' | 'en', WorksLang> = { en: WORKS_EN, zh: WORKS_EN }

// Section cover images. Drop a JPG at each path (public/works/covers/<id>.jpg).
// If a file is missing, the card shows a numbered gradient placeholder instead.
export const SECTION_COVERS: Record<string, string> = {
  ai: `${import.meta.env.BASE_URL}works/covers/ai.jpg`,
  space: `${import.meta.env.BASE_URL}works/covers/space.jpg`,
  data: `${import.meta.env.BASE_URL}works/covers/data.jpg`,
  research: `${import.meta.env.BASE_URL}works/covers/research.jpg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
