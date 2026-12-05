/* 静态资源前缀：部署在子路径（GitHub Pages 项目站点 /repo/）时，
   所有 public 下的图片、PDF、视频都必须跟着 base 走，否则会 404。
   本地开发与根路径部署时 BASE 为 '/'，拼接结果与原来完全一致。 */
export const BASE = import.meta.env.BASE_URL

export const asset = (path = '') => `${BASE}${String(path).replace(/^\/+/, '')}`
