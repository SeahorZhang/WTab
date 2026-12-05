import { baseLayout, layoutConfig as _layoutConfig, resolveIconUrl, type Widget, appConfig } from '../config'
import type { ContextmenuTs, pageTypeTs } from '@/types'

export const layout = ref()
export const layoutConfig = ref(_layoutConfig)
export const config = ref(appConfig)
export const pageType = ref<pageTypeTs | null>(null)
export const settingsDialogVisible = ref(false)
export const addIconDialogVisible = ref(false)

export const editWidget = ref<Widget>({
  id: '',
  icon: '',
  name: '',
  url: '',
})

export const contextmenuData = ref<ContextmenuTs>({
  type: 'desktop',
  visible: false,
  x: 0,
  y: 0
})


const LS_KEYS = {
  LAYOUT: 'w-tab_layout',
}

// 保存数据到localStorage
const saveToStorage = useDebounceFn((key: string, data) => {
  localStorage.setItem(key, JSON.stringify(data))
}, 300, { maxWait: 1000 })

/**
 * 图标预加载池
 *
 * 保留 Image 实例引用，避免对象被 GC 回收后请求被取消。
 */
const preloadingPool = new Set<HTMLImageElement>()

/**
 * 尽早发起图标请求
 *
 * 图标的展示不依赖图片本身：卡片与占位文字在首帧就会渲染，
 * 这里只是把网络请求提前到组件挂载之前，缩短图片到位的时间。
 */
export function preloadIcons(urls: (string | undefined)[]) {
  for (const url of urls) {
    if (!url) continue

    const img = new Image()
    img.decoding = 'async'
    img.onload = img.onerror = () => preloadingPool.delete(img)
    preloadingPool.add(img)
    img.src = url
  }
}

/**
 * 保存整个布局
 */
export function saveLayout(icons: Widget[]) {
  layout.value = icons
  saveToStorage(LS_KEYS.LAYOUT, icons)
}

/**
 * 把历史数据里的远程图标地址回迁为本地路径
 *
 * 仅在确实发生替换时回写 localStorage，避免每次启动都做无意义的写入。
 */
function migrateLegacyIcons(icons: Widget[]): Widget[] {
  let changed = false
  const next = icons.map((item) => {
    const resolved = resolveIconUrl(item.icon)
    if (resolved !== item.icon) {
      changed = true
      return { ...item, icon: resolved }
    }
    return item
  })

  if (changed) {
    saveToStorage(LS_KEYS.LAYOUT, next)
  }
  return next
}

/**
 * 初始化布局
 */
export function initLayout() {
  const data = localStorage.getItem(LS_KEYS.LAYOUT) || null
  if (data) {
    try {
      layout.value = migrateLegacyIcons(JSON.parse(data) as Widget[])
    } catch {
      localStorage.removeItem(LS_KEYS.LAYOUT)
    }
  }

  if (!layout.value) {
    saveToStorage(LS_KEYS.LAYOUT, baseLayout)
    layout.value = baseLayout
  }

  preloadIcons(layout.value.map((item: Widget) => item.icon))
}

/**
 * 删除小部件
 */
export function delLayout(id: string) {
  saveLayout(layout.value.filter((item: Widget) => item.id !== id))
}

/**
 * 添加新小部件
 */
export function addLayout(widget: Widget) {
  const newLayout: Widget[] = [...layout.value, widget]
  saveLayout(newLayout)
}

/**
 * 更新小部件
 */
export function updateLayout(widget: Widget) {
  const index = layout.value.findIndex((item: Widget) => item.id === widget.id)
  layout.value[index] = widget
  saveLayout(layout.value)
}
