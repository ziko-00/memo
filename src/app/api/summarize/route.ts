import { NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'

const SUMMARIZE_SYSTEM_INSTRUCTION = `당신은 메모를 간단명료하게 요약하는 도우미입니다.

다음 규칙으로 요약해주세요:
1. 핵심 내용만 2~4개 포인트로 정리
2. 각 포인트는 한 문장으로 간결하게
3. 포인트마다 줄바꿈(\\n)으로 구분하여 가독성 확보
4. 불필요한 수식어나 접속사는 생략`

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY가 설정되지 않았습니다.' },
        { status: 500 }
      )
    }

    const body = await request.json()
    const { title, content } = body as { title?: string; content?: string }

    if (!content || typeof content !== 'string') {
      return NextResponse.json(
        { error: '메모 내용(content)이 필요합니다.' },
        { status: 400 }
      )
    }

    const ai = new GoogleGenAI({ apiKey })
    const memoText = title ? `[제목] ${title}\n\n[내용]\n${content}` : content

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite',
      contents: memoText,
      config: {
        systemInstruction: SUMMARIZE_SYSTEM_INSTRUCTION,
      },
    })

    const summary = response.text?.trim()
    if (!summary) {
      return NextResponse.json(
        { error: '요약 생성에 실패했습니다.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ summary })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : '요약 처리 중 오류가 발생했습니다.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
