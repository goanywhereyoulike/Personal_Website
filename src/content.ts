// Implementation: MIT. Original portfolio prose: All Rights Reserved.
// See ../LICENSING.md and ../CONTENT_LICENSE.md for the licensing boundary.
import portfolioMeta from './portfolio-meta.json'

export type Locale = 'en' | 'zh-CN'

export type Project = {
  slug: string
  index: string
  title: string
  subtitle: string
  role: string
  dates: string
  summary: string
  responsibility: string
  problem: string
  approach: string
  result: string
  technologies: string[]
  image: string
  alt: string
  link?: string
  linkLabel?: string
}

export type ExperienceItem = {
  id: string
  kind: 'education' | 'work'
  years: string
  role: string
  org: string
  detail: string
}

export const content = {
  en: {
    home: portfolioMeta.home.en,
    openCase: 'View project',
    caseLabels: {
      responsibility: 'Role and contribution',
      problem: 'Challenge',
      approach: 'Implementation',
      result: 'Outcome',
      tools: 'Tools and technologies',
    },
    projects: portfolioMeta.projects.en as Project[],
    experience: [
      {
        id: 'npu',
        kind: 'education',
        years: '2012.09—2016.06',
        role: 'BEng, Composite Materials and Engineering',
        org: 'Northwestern Polytechnical University',
        detail: 'Studied materials science, composite processing, and microstructural analysis; completed research on graphene and nanocellulose composite electrodes.',
      },
      {
        id: 'manchester',
        kind: 'education',
        years: '2016.09—2017.11',
        role: 'MSc, Advanced Engineering Materials',
        org: 'The University of Manchester',
        detail: 'Graduated with Merit; researched composite microstructures using X-ray computed tomography, 3D reconstruction, and quantitative analysis.',
      },
      {
        id: 'ymtc',
        kind: 'work',
        years: '2018.01—2019.06',
        role: 'Failure Analysis Engineer',
        org: 'Yangtze Memory Technologies',
        detail: 'Conducted product failure-analysis testing, developed test plans, assessed reliability, and supported cross-functional process improvement.',
      },
      {
        id: 'lasalle',
        kind: 'education',
        years: '2019.07—2022.06',
        role: 'BSc, Game Programming',
        org: 'LaSalle College Vancouver',
        detail: 'Studied algorithms, data structures, 3D geometry, linear algebra, networking, databases, and 3D modeling; received the Spring 2022 Outstanding Achievement Award.',
      },
      {
        id: 'taikong',
        kind: 'work',
        years: '2024.09—PRESENT',
        role: 'Technical Artist / VFX Lead',
        org: 'Taikong Animation · Wuhan',
        detail: 'Develop real-time rendering, VFX, production tools, and team workflows for a Unity URP title.',
      },
    ] as ExperienceItem[],
    contact: {
      body: 'Open to technical artist roles and selected collaborations in real-time graphics and production tools.',
      copy: 'Copy email',
      copied: 'Email copied',
      resumeEn: 'Download resume',
      resumeZh: 'Chinese resume',
      back: 'Back to top',
    },
  },
  'zh-CN': {
    home: portfolioMeta.home['zh-CN'],
    openCase: '查看项目',
    caseLabels: {
      responsibility: '职责与贡献',
      problem: '项目挑战',
      approach: '技术实现',
      result: '项目结果',
      tools: '工具与技术',
    },
    projects: portfolioMeta.projects['zh-CN'] as Project[],
    experience: [
      {
        id: 'npu',
        kind: 'education',
        years: '2012.09—2016.06',
        role: '复合材料与工程 · 本科',
        org: '西北工业大学',
        detail: '学习材料科学、复合材料工艺与微观分析；完成石墨烯/纳米纤维素复合电极相关研究。',
      },
      {
        id: 'manchester',
        kind: 'education',
        years: '2016.09—2017.11',
        role: '高级工程材料 · 硕士',
        org: '曼彻斯特大学',
        detail: '以 Merit 成绩毕业；使用 X 射线断层扫描、三维重建与定量分析研究复合材料微观结构。',
      },
      {
        id: 'ymtc',
        kind: 'work',
        years: '2018.01—2019.06',
        role: '失效分析工程师',
        org: '长江存储科技有限责任公司',
        detail: '负责产品失效分析测试，制定并执行测试方案，评估产品性能与可靠性，并协同推进工艺改进。',
      },
      {
        id: 'lasalle',
        kind: 'education',
        years: '2019.07—2022.06',
        role: '游戏编程 · 本科',
        org: '温哥华拉萨尔学院',
        detail: '学习算法与数据结构、三维几何、线性代数、网络、数据库与三维建模；获 2022 年春季优秀成就奖。',
      },
      {
        id: 'taikong',
        kind: 'work',
        years: '2024.09—至今',
        role: '技术美术 / 特效组长',
        org: '太崆动漫 · 武汉',
        detail: '负责 Unity URP 项目的实时渲染、视觉特效、制作工具与流程规范。',
      },
    ] as ExperienceItem[],
    contact: {
      body: '目前开放技术美术岗位机会，也欢迎实时图形与生产工具方向的项目合作。',
      copy: '复制邮箱',
      copied: '邮箱已复制',
      resumeEn: '英文简历',
      resumeZh: '中文简历',
      back: '返回顶部',
    },
  },
} as const
