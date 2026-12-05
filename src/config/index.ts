
export const layoutConfig = {
  baseSize: 70, // 卡片大小
  baseMargin: 40, // 卡片间距
}
export type LayoutConfig = typeof layoutConfig

export const appConfig = {
  title: 'WTab', // 起始标题
  isDate: true, // 是否显示日期
  dateFormat: 'YYYY年MM月DD日 LMLD dddd', // 日期格式
  timeFormat: 'HH:mm:ss',
  editMode: false, // 是否开启编辑模式
}
export type AppConfig = typeof appConfig

/**
 * 内置图标目录
 *
 * 图标放在 public/icons 下，构建后原样拷贝到产物根目录，因此地址是一个
 * 稳定的相对路径，不会随构建 hash 变化，也不受网络环境影响。
 */
export const iconBaseUrl = './icons/'

/** 内置图标文件名清单，用于把历史远程地址回迁到本地 */
const localIconFiles = [
  'V2EX.webp',
  'NAS.webp',
  'youminxingkong.webp',
  'bilibili.webp',
  'qBittorrent.webp',
  'MoviePilot.png',
  'GitHub.webp',
  'M-Team.webp',
  'ChatGPT.webp',
  'Emby.webp',
]

const localIconSet = new Set(localIconFiles)

/** 历史版本使用过的远程图标域名 */
const legacyIconHosts = ['raw.githubusercontent.com', 'cdn.jsdelivr.net']

/**
 * 把历史遗留的远程图标地址还原成本地路径
 *
 * 老数据把内置图标存成了 raw.githubusercontent.com 的地址，且该路径在仓库中
 * 已不存在（404）。这里按文件名映射回 public/icons，避免用户升级后图标全部丢失。
 */
export function resolveIconUrl(icon: string): string {
  if (!icon) return icon

  const fileName = icon.split('?')[0].split('/').pop() ?? ''
  if (!localIconSet.has(fileName)) return icon

  try {
    const { hostname } = new URL(icon, window.location.href)
    const isLegacy = legacyIconHosts.some(
      (host) => hostname === host || hostname.endsWith(`.${host}`),
    )
    return isLegacy ? iconBaseUrl + fileName : icon
  } catch {
    return icon
  }
}

const widget = {
  icon: '',
  id: '',
  name: '',
  url: '',
}

export const baseLayout = [
  {
    name: 'V2EX',
    id: 'MoaQ8fHjqFW_MayQNp1k9',
    url: 'https://www.v2ex.com/',
    icon: iconBaseUrl + 'V2EX.webp',
  },
  {
    name: 'NAS',
    id: 'MrQ2t6VfNrSRhGLQVpzOM',
    url: 'http://192.168.100.2',
    icon: iconBaseUrl + 'NAS.webp',
  },
  {
    name: '游民星空',
    id: 'ScITgrj6zR0ODSfXbewNv',
    url: 'https://www.gamersky.com/indexbeta/',
    icon: iconBaseUrl + 'youminxingkong.webp',
  },
  {
    name: '哔哩哔哩',
    id: 'Ug6obiFL8SuDM_D33Tnyk',
    url: 'https://www.bilibili.com/',
    icon: iconBaseUrl + 'bilibili.webp',
  },
  {
    name: 'qBittorrent',
    id: 'i99w7ioy6bJnV7Oz7Ckto',
    url: 'http://192.168.100.2:8085/#/',
    icon: iconBaseUrl + 'qBittorrent.webp',
  },
  {
    name: 'MoviePilot',
    id: 'Z7UKhKjZ3jJbIYN4C1-B-',
    url: 'http://192.168.100.2:8762',
    icon: iconBaseUrl + 'MoviePilot.png',
  },
  {
    name: 'GitHub',
    id: '35w90x_VBvHe2C6S68SqL',
    url: 'https://github.com/SeahorZhang?tab=repositories',
    icon: iconBaseUrl + 'GitHub.webp',
  },
  {
    name: 'M-Team',
    id: '6SL7c9yNOX-NUfkv26-XZ',
    url: 'https://zp.m-team.io/',
    icon: iconBaseUrl + 'M-Team.webp',
  },
  {
    name: 'ChatGPT',
    id: '7O1SZp1l_PtMQEpIiaocg',
    url: 'https://chatgpt.com/c/6774a7c9-3b00-8002-8a02-69339fe8bba1',
    icon: iconBaseUrl + 'ChatGPT.webp',
  },
  {
    name: 'Emby',
    id: 'U1fiKQepNr_SLI7HZwgnM',
    url: 'http://192.168.100.2:8096/web/index.html#!/home',
    icon: iconBaseUrl + 'Emby.webp',
  },
]
export type Widget = typeof widget
