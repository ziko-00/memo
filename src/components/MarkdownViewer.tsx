'use client'

import dynamic from 'next/dynamic'
import '@uiw/react-markdown-preview/markdown.css'

const Markdown = dynamic(
  () =>
    import('@uiw/react-md-editor').then(mod => mod.default.Markdown),
  { ssr: false }
)

interface MarkdownViewerProps {
  source: string
  /** true: 원본 그대로 출력 (줄바꿈·기호 유지), false: 마크다운 렌더링 */
  plain?: boolean
  /** true: 연속 줄바꿈을 1개로 축소 (요약 등에 사용) */
  collapseLineBreaks?: boolean
}

function collapseNewlines(text: string): string {
  return text.replace(/\n{2,}/g, '\n').replace(/\r\n/g, '\n')
}

export default function MarkdownViewer({
  source,
  plain = false,
  collapseLineBreaks = false,
}: MarkdownViewerProps) {
  let text = source || ''
  if (collapseLineBreaks) {
    text = collapseNewlines(text)
  }

  if (plain) {
    return (
      <pre
        className="font-sans text-inherit whitespace-pre-wrap break-words m-0 p-0 bg-transparent border-0 overflow-visible"
        style={{ whiteSpace: 'pre-wrap' }}
      >
        {text}
      </pre>
    )
  }

  return (
    <div data-color-mode="light" className="wmde-markdown-var">
      <Markdown source={text} style={{ whiteSpace: 'pre-wrap' }} />
    </div>
  )
}
