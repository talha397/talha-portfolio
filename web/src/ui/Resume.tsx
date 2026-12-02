import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/talhawsu' },
  { id: 'email', label: 'Email', href: 'mailto:talhajameel397@gmail.com' },
]

interface ResumeGroup {
  heading?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}

// Each entry is one camera stop. The number of entries must equal FOCUS_POINTS.length
// in src/data/focusPoints.ts (currently 5).
const RESUME_EN: { title: string; entries: ResumeEntry[] } = {
  title: 'Résumé',
  entries: [
    {
      period: '2016 – 2019',
      place: 'Electrical Engineering',
      role: 'Al-Imran Techno Solutions · Hyderabad → Qatar Rail · Doha',
      points: [
        'Site engineer on commercial electrical installs, leading multidisciplinary site teams',
        'QA/QC engineer for HV/MV/LV/ELV systems on the Doha Metro, 100% compliance',
        'Where I learned systems thinking and to sweat the implementation details',
      ],
    },
    {
      period: '2019 – 2023',
      place: 'Amazon · Hyderabad',
      role: 'Risk Investigator',
      points: [
        'Led a global cross-functional team of 40 investigators',
        'Redesigned investigation workflows with senior management, cutting cycle time 15%',
        'Onboarded and trained 75 people on SOPs and fraud detection',
        'Spotted counterfeit-seller patterns that prevented multi-million-dollar losses',
      ],
    },
    {
      period: '2024 – 2026',
      place: 'Wichita State University',
      role: 'MS in Innovation Design · GPA 3.9 · Dec 2026',
      points: [
        'Design thinking, prototyping, UI/UX, information architecture, product management',
        'Professional Scrum Master I (PSM I), Scrum.org',
        'Google UX Design Certificate, in progress',
      ],
    },
    {
      period: '2024 – 2025',
      place: 'College of Innovation Design · WSU',
      role: 'Graduate Research Assistant · UX Designer',
      points: [
        'NASA SUITS: AR spacesuit UI evaluated at Johnson Space Center, +25% prototype adoption',
        'Ran 9 usability tests and IBM Enterprise Design Thinking workshops',
        'Kansas SBDC: BI dashboard for leadership, KPIs mapped to org goals',
        'Wichita Heat Island: design research with residents and urban planners',
      ],
    },
    {
      period: '2025 – Now',
      place: 'SensAI',
      role: 'AI Product Manager & UX Lead',
      points: [
        'AI-native career advisor for high school and college students',
        'Own roadmap, OKRs, research, design and launch across 5 agile sprints',
        'Shipped it myself in Next.js, React and TypeScript on Vercel',
        'First school pilot live in India; O*NET data for 4 markets',
      ],
      groups: [
        {
          heading: 'Get in touch',
          sub: 'Open to Product & UX roles',
          links: SOCIAL_LINKS,
        },
      ],
    },
  ],
}

// The site ships English only (the language toggle is hidden), so both keys share one copy.
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: RESUME_EN,
  zh: RESUME_EN,
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
