// 站点内容数据：集中在这里，后续替换图片 / 补充信息只改这一个文件
import { asset } from '../lib/base'

export const profile = {
  name: '梁琼方',
  nameEn: 'KK',
  role: '客户执行 AE ／ 项目管理 PM',
  age: '26',
  city: '广州',
  phone: '13611446674',
  email: '13611446674@163.com',
  status: '求职中 · 可到岗',
  available: 'OPEN TO WORK · 2026',
  headline: 'PORTFOLIO',
  tagline: '统筹全局，让创意落地。',
  intro:
    '3 年广告营销项目管理经验，服务母婴、零售、快消与 IP 内容客户。做过线上线下多渠道物料设计延展落地、媒介投放与短视频内容生产交付、多场线下活动的项目执行。',
  keywords: ['项目统筹', '物料跟进', '投放执行'],
  // 简历 / 作品集 PDF：文件放进 public/ 后按钮自动变为可下载
  pdfs: [
    /* ?v= 用于绕过浏览器对同名 PDF 的旧缓存，download 仍是原文件名 */
    { key: 'resume', label: '简历', href: `${asset('resume.pdf')}?v=20261206b`, file: '梁琼方CV_2026.pdf' },
    { key: 'portfolio', label: '作品集', href: `${asset('portfolio.pdf')}?v=20261206`, file: '【Portfolio】梁琼方的作品集.pdf' },
  ],
  contactIntro: '从需求对接到落地执行，统筹物料、内容与活动，多方协作全程推进。',
  marquee: '项目管理 PM · 客户执行 AE · 广州 · 3 年广告营销 · 物料统筹 / 活动执行 / 内容生产 ·',
  introLong: [
    '本科会展策划与管理专业。长期担任项目推进角色：需求对接、方案策划、资源协调、落地执行、结案复盘。',
    '具备多项目并行、跨部门（客户／设计／执行／供应商／媒介）协调与节点把控能力。',
  ],
  languages: '普通话 · 粤语 · 英语（CET-6）',
  education: '本科 · 会展策划与管理',
  skills: [
    '项目管理',
    '跨部门协调',
    '活动策划',
    '文案策划',
    'AI 辅助办公',
    'Office',
    'Ps / Pr / 剪映',
  ],
  clients: [
    { name: '美赞臣', en: 'Mead Johnson', logo: null },
    { name: '安利', en: 'Amway', logo: null },
    { name: 'Grid Coffee', en: 'GRID COFFEE', logo: null },
    { name: '希音', en: 'SHEIN', logo: null },
    { name: '万科', en: 'Vanke', logo: null },
    { name: '搜狐 IP', en: 'SOHU IP', logo: null },
  ],
}


export const experiences = [
  {
    period: '2025.03 — 2026.09',
    company: '北京嘻柚互娱文化传媒',
    title: '项目执行 PM',
    points: [
      '项目统筹：负责短视频脚本与标题撰写，统筹内容生产排期与剪辑、审核协作，把控信息溯源与舆情风险，保障团队内容稳定产出。',
      '门店物料落地跟进：统筹品牌全国门店线下物料与线上宣传物料的延展落地，对接品牌需求、协调设计及相关方推进交付，保障门店物料按期落地与品牌视觉统一。',
      '媒介投放与内容执行：负责 IP 渠道传播项目的执行，协同媒介中台，按账号调性与预算完成博主资源筛选与投放配置，跟进内容上线，收集传播数据并输出结案复盘与优化建议。',
    ],
  },
  {
    period: '2022.10 — 2025.01',
    company: '广州谱思广告',
    title: '客户主任 AE',
    points: [
      '客户沟通与跨部门协作：准确理解需求，收集反馈并传达至设计、文案、视频团队，确保创意符合客户期望。',
      '项目管理：制定时间规划、协调内部资源、把控质量与进度，推动项目按期交付。',
      '预算与比稿：按客户预算制定报价、监控成本；整理案例、团队与服务 SOP 等回标资料，协同设计提供创意方向。',
    ],
  },
]
