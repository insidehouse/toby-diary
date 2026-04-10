import { Client } from '@notionhq/client'
import type {
  PageObjectResponse,
  PartialPageObjectResponse,
} from '@notionhq/client/build/src/api-endpoints'

export interface DiaryEntry {
  id: string
  title: string
  content: string
  date: string
  photo?: string
  tags?: string[]
  mood?: string
  threadsUrl?: string
}

export interface DiaryPhoto {
  src: string
  caption: string
}

const FALLBACK_ENTRIES: DiaryEntry[] = [
  {
    id: 'fallback-1',
    title: '又被拍到醜照了',
    date: '2026-04-10',
    content:
      '今天睡覺被偷拍，據說我又擺出海參姿勢了。拜託，那叫放鬆好嗎？你們人類睡覺也沒多好看啊。結果那張照片被發到 Threads 上，按讚數比我的正面照還多，我到底是靠什麼紅的？',
  },
  {
    id: 'fallback-2',
    title: '路障勤務報告',
    date: '2026-04-07',
    content:
      '今天在走廊執行路障任務三次。第一次成功讓主人繞路，第二次差點被踩到（是你們走路不看地板好嗎），第三次直接被抱走，任務失敗。明天要換個更隱蔽的位置。',
  },
  {
    id: 'fallback-3',
    title: '撒嬌預警系統故障',
    date: '2026-04-03',
    content:
      '本來打算保持高冷人設，結果主人摸了我的下巴，我就不小心打呼了。更丟臉的是我還翻肚子了。高冷人設維持時間：大概 0.3 秒。算了，被摸的感覺太舒服了，人設什麼的明天再說。',
  },
]

function isFullPage(
  page: PageObjectResponse | PartialPageObjectResponse
): page is PageObjectResponse {
  return 'properties' in page
}

function extractTitle(page: PageObjectResponse): string {
  const prop = page.properties['標題']
  if (prop?.type === 'title') {
    return prop.title.map((t) => t.plain_text).join('') || ''
  }
  return ''
}

function extractRichText(page: PageObjectResponse, propName: string): string {
  const prop = page.properties[propName]
  if (prop?.type === 'rich_text') {
    return prop.rich_text.map((t) => t.plain_text).join('') || ''
  }
  return ''
}

function extractDate(page: PageObjectResponse): string {
  const prop = page.properties['日期']
  if (prop?.type === 'date' && prop.date?.start) {
    return prop.date.start
  }
  return ''
}

function extractFirstFileUrl(page: PageObjectResponse): string | undefined {
  const prop = page.properties['照片']
  if (prop?.type === 'files' && prop.files.length > 0) {
    const first = prop.files[0]
    if (first.type === 'file') {
      return first.file.url
    }
    if (first.type === 'external') {
      return first.external.url
    }
  }
  return undefined
}

function extractMultiSelect(page: PageObjectResponse, propName: string): string[] | undefined {
  const prop = page.properties[propName]
  if (prop?.type === 'multi_select' && prop.multi_select.length > 0) {
    return prop.multi_select.map((item) => item.name)
  }
  return undefined
}

function extractSelect(page: PageObjectResponse, propName: string): string | undefined {
  const prop = page.properties[propName]
  if (prop?.type === 'select' && prop.select) {
    return prop.select.name
  }
  return undefined
}

function extractUrl(page: PageObjectResponse, propName: string): string | undefined {
  const prop = page.properties[propName]
  if (prop?.type === 'url' && prop.url) {
    return prop.url
  }
  return undefined
}

function mapPageToDiaryEntry(page: PageObjectResponse): DiaryEntry {
  return {
    id: page.id,
    title: extractTitle(page),
    content: extractRichText(page, '內容'),
    date: extractDate(page),
    photo: extractFirstFileUrl(page),
    tags: extractMultiSelect(page, '標籤'),
    mood: extractSelect(page, '心情'),
    threadsUrl: extractUrl(page, 'Threads'),
  }
}

export async function getDiaryEntries(): Promise<DiaryEntry[]> {
  const apiKey = import.meta.env.NOTION_API_KEY
  const dataSourceId = import.meta.env.NOTION_DATA_SOURCE_ID

  if (!apiKey || !dataSourceId) {
    return FALLBACK_ENTRIES
  }

  try {
    const notion = new Client({ auth: apiKey })

    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
      sorts: [
        {
          property: '日期',
          direction: 'descending',
        },
      ],
    })

    const entries = response.results
      .filter(isFullPage)
      .map(mapPageToDiaryEntry)

    return entries
  } catch (error) {
    console.error('Failed to fetch diary entries from Notion:', error)
    return FALLBACK_ENTRIES
  }
}

export async function getDiaryPhotos(): Promise<DiaryPhoto[]> {
  const entries = await getDiaryEntries()

  return entries
    .filter((entry): entry is DiaryEntry & { photo: string } => Boolean(entry.photo))
    .map((entry) => ({
      src: entry.photo,
      caption: entry.title,
    }))
}
