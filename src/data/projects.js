// 项目内容：按作品集 PDF 的三大分类排列，图片清单位于 gallery.js
import { gallery } from './gallery'
import { asset } from '../lib/base'

export const categories = [
  { id: 'all', label: '全部' },
  { id: 'posm', label: '物料设计' },
  { id: 'event', label: '线下活动' },
  { id: 'video', label: '视频制作' },
]

/* 给每张素材补全绝对路径（合并项目可能来自多个目录） */
const from = (...dirs) =>
  dirs.flatMap((dir) =>
    (gallery[dir] || []).map((it) => ({ ...it, d: dir, src: asset(`img/${dir}/${it.f}`) }))
  )

const rawProjects = [
  // ---------- 01 物料设计 ----------
  {
    id: 'grid-coffee',
    no: '01',
    group: 'posm',
    title: 'Grid Coffee 全国门店物料延展',
    featured: true,
    meta: {
      客户: 'Grid Coffee',
      时间: '2026',
      角色: 'PM 统筹',
      产出: '围挡 + 玻璃贴 + 开业海报',
    },
    desc: '按品牌规范延展门店围挡、电子屏、开业海报等物料；推进设计下单、排期与打样校对，覆盖全国 60+ 门店、每季度 140+ 点位投放。',
    dir: 'grid-coffee',
  },
  {
    id: 'mjn-longform',
    no: '02',
    group: 'posm',
    title: '美赞臣 社媒长图 & 产品详情页',
    featured: true,
    meta: {
      客户: '美赞臣',
      时间: '2024',
      角色: 'AE 对接',
      产出: '公众号长图 + 电商详情页',
    },
    desc: '作为对接枢纽跟进客户需求与多方协调，把控长图、详情页的版面排版与图文设计，交付前逐屏校对文案、图示与规格，确保物料准确、按时上线。',
    media: from('mjn-longform', 'mjn-detail'),
  },
  {
    id: 'mjn-annual',
    no: '03',
    group: 'posm',
    title: '美赞臣 2024 年度线上平台投放设计',
    meta: {
      客户: '美赞臣',
      时间: '2022—2024',
      角色: 'AE 对接',
      产出: 'KV / banner / 落地页',
    },
    desc: '统筹年度线上投放素材的对接与产出，围绕主视觉延展 banner、社媒图及落地页等多类物料。',
    dir: 'mjn-annual',
  },
  {
    id: 'mjn-posm',
    no: '04',
    group: 'posm',
    title: '美赞臣产品 POSM 物料设计',
    meta: {
      客户: '美赞臣',
      时间: '2024',
      角色: 'AE 对接',
      产出: '立牌 / 堆头 / 价签 / 吊旗',
    },
    desc: '统筹立牌、堆头、价签、吊旗等 POSM 门店物料，严格遵循品牌规范并对齐 KV 色彩，保证视觉统一。',
    dir: 'mjn-posm',
  },
  {
    id: 'mjn-picturebook',
    no: '05',
    group: 'posm',
    title: '美赞臣铂睿 互动绘本设计',
    layout: 'tile',
    meta: {
      客户: '美赞臣铂睿',
      时间: '2024',
      角色: 'AE 对接',
      产出: '互动绘本',
    },
    desc: '互动绘本的画面策划与设计对接，配合印刷工艺与装帧要求逐页校对文件。',
    dir: 'mjn-picturebook',
  },
  {
    id: 'mjn-ip',
    no: '06',
    group: 'posm',
    title: '美赞臣雇主品牌 IP · 美小赞表情包',
    layout: 'tile',
    meta: {
      客户: '美赞臣',
      时间: '2023',
      角色: 'AE 对接',
      产出: 'IP 形象 + GIF 表情包',
    },
    desc: '围绕客户需求协调确定 IP 方案，统筹设计 IP 形象；后期依据客户提供的表情包词条策划对应动作与表情，产出成套 GIF 表情包。',
    dir: 'mjn-ip',
  },
  {
    id: 'artistry',
    no: '07',
    group: 'posm',
    title: '安利雅姿 丽龄组合物料设计',
    meta: {
      客户: '安利雅姿',
      时间: '2023',
      角色: 'AE 对接',
      产出: '组合物料',
    },
    desc: '产品组合物料设计：主视觉、组合展示与终端陈列物料，把控品牌调性与输出规格。',
    dir: 'artistry',
  },
  {
    id: 'qiaodan',
    no: '08',
    group: 'posm',
    title: '中国乔丹 小程序商城 UI 设计',
    meta: {
      客户: '中国乔丹',
      时间: '2023',
      角色: 'AE 对接',
      产出: '小程序 UI',
    },
    desc: '小程序商城界面梳理：首页楼层、商品列表、详情与活动页，按运营节奏迭代界面与图文素材。',
    dir: 'qiaodan',
  },
  {
    id: 'qdm-h5',
    no: '09',
    group: 'posm',
    title: '钱大妈 年度消费总结 H5 设计',
    meta: {
      客户: '钱大妈',
      时间: '2024',
      角色: 'AE 对接',
      产出: 'H5 分屏',
    },
    desc: '对接客户需求，确认 H5 的内容结构与视觉设计方案；统筹年度消费总结 H5 的分屏呈现，明确数据展示方式，并完成分享页的视觉设计。',
    dir: 'qdm-h5',
  },

  // ---------- 02 线下活动 ----------
  {
    id: 'xinshijie',
    no: '10',
    group: 'event',
    title: '新世界星辉 IP 物料定制执行',
    meta: {
      客户: '新世界星辉',
      时间: '2024',
      角色: '执行统筹',
      产出: 'IP 定制物料',
    },
    desc: 'IP 定制物料的设计对接与制作执行：清单拆分、供应商比价、打样确认与现场交付。',
    dir: 'xinshijie',
  },
  {
    id: 'roadshow',
    no: '11',
    group: 'event',
    title: '美赞臣 线下路演活动',
    layout: 'duo',
    meta: {
      客户: '美赞臣',
      时间: '2024',
      角色: 'PM 统筹',
      产出: '互动方案 + 活动物料',
    },
    desc: '负责输出活动执行方案，完成场地布局与动线设计、现场游戏环节策划，统筹活动物料设计；沉淀可复用规范，输出全国巡展可复制的活动模板与物料模板，保障各站落地形式统一、便于多城复制执行。',
    media: from('leyou', 'caravan').filter((it) => it.f !== 'P29_01.jpg'),
  },
  {
    id: 'culture-month',
    no: '12',
    group: 'event',
    title: '美赞臣文化月 活动物料设计与执行',
    meta: {
      客户: '美赞臣',
      时间: '2023',
      角色: '执行统筹',
      产出: '文化月物料',
    },
    desc: '企业内部文化月物料设计与制作执行，从视觉延展到现场布置全流程跟进。',
    dir: 'culture-month',
  },
  {
    id: 'watsons',
    no: '13',
    group: 'event',
    title: '屈臣氏 三八节内部文化活动物料与执行',
    meta: {
      客户: '屈臣氏',
      时间: '2024',
      角色: 'AE 对接',
      产出: '企业活动物料 + 执行',
    },
    desc: '配合 HR 部门开展企业内部文化活动，负责场地布置、互动环节与节庆物料设计制作；把控成本与工期，统筹现场落地执行。',
    dir: 'watsons',
  },
  {
    id: 'zhujiang',
    no: '14',
    group: 'event',
    title: '珠江星火 1926 国庆活动美陈设计',
    meta: {
      客户: '珠江星火 1926',
      时间: '2024',
      角色: '执行统筹',
      产出: '国庆美陈',
    },
    desc: '国庆美陈方案与物料落地：点位勘察、尺寸复核、搭建排期与现场验收。',
    dir: 'zhujiang',
  },

  // ---------- 03 视频制作 ----------
  {
    id: 'douyin-football',
    no: '15',
    group: 'video',
    title: '抖音足球嘉年华 case video',
    layout: 'video',
    pair: true,
    meta: {
      客户: '抖音',
      时间: '2025',
      角色: '执行统筹',
      产出: '案例视频',
    },
    desc: '活动 case video 的素材梳理与剪辑包装。',
    videos: [
      {
        src: asset('video/douyin-football.mp4'),
        poster: asset('video/douyin-football.jpg'),
        ar: '16 / 9',
      },
    ],
  },
  {
    id: 'sohu-english',
    no: '16',
    group: 'video',
    title: '搜狐《张朝阳的英语课》视频制作',
    featured: true,
    layout: 'video',
    pair: true,
    badge: '节选 90 秒',
    meta: {
      客户: '搜狐',
      时间: '2025—2026',
      角色: 'PM 统筹',
      产出: '日均 4 条成片',
    },
    desc: '直播切片二创：标题与脚本撰写、信息溯源与舆情风险排查，搭 SOP 保障日均 4 条成片按时交付。',
    videos: [
      {
        src: asset('video/sohu-english.mp4'),
        poster: asset('video/sohu-english.jpg'),
        ar: '9 / 16',
      },
    ],
  },
  {
    id: 'sohu-ip',
    no: '17',
    group: 'video',
    title: '搜狐 IP 栏目 social 视频制作',
    layout: 'videos',
    stack: true,
    meta: {
      客户: '搜狐',
      时间: '2025—2026',
      角色: 'PM 统筹',
      产出: 'social 视频',
    },
    desc: '统筹 28 周年庆、物理课、关注流大会等栏目 social 视频的剪辑制作，把控成片与交付质量。',
    videos: [
      { label: '28 周年庆', src: asset('video/sohu-ip-28.mp4'), poster: asset('video/sohu-ip-28.jpg'), ar: '9 / 16' },
      {
        label: '张朝阳的物理课',
        src: asset('video/sohu-ip-physics.mp4'),
        poster: asset('video/sohu-ip-physics.jpg'),
        ar: '9 / 16',
      },
      {
        label: '关注流大会 · 预告',
        src: asset('video/sohu-ip-preview.mp4'),
        poster: asset('video/sohu-ip-preview.jpg'),
        ar: '16 / 9',
      },
      {
        label: '关注流大会 · 转盘',
        src: asset('video/sohu-ip-wheel.mp4'),
        poster: asset('video/sohu-ip-wheel.jpg'),
        ar: '3 / 4',
      },
    ],
  },
]

export const projects = rawProjects.map((p) => ({
  ...p,
  images: p.media || from(p.dir),
}))
