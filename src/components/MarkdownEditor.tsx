'use client'

import dynamic from 'next/dynamic'
/* CSS는 globals.css에서 import (Next.js: node_modules CSS를 컴포넌트에서 직접 import 불가) */

const MDEditor = dynamic(
  () => import('@uiw/react-md-editor').then(mod => mod.default),
  { ssr: false }
)

interface MarkdownEditorProps {
  value: string
  onChange: (value?: string) => void
  height?: number
  placeholder?: string
}

export default function MarkdownEditor({
  value,
  onChange,
  height = 280,
  placeholder = '메모 내용을 마크다운으로 입력하세요',
}: MarkdownEditorProps) {
  return (
    <div data-color-mode="light">
      <MDEditor
        value={value}
        onChange={onChange}
        height={height}
        preview="live"
        textareaProps={{
          placeholder,
        }}
      />
    </div>
  )
}
