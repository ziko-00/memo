# Supabase memos 테이블 생성 가이드

## 1단계: SQL Editor 열기

아래 링크로 Supabase 대시보드 SQL Editor를 엽니다.

**→ [SQL Editor 열기](https://supabase.com/dashboard/project/wayoeuslmgjbnewgfaqy/sql/new)**

(로그인이 필요할 수 있습니다)

## 2단계: 아래 SQL 복사 & 실행

SQL Editor에 아래 SQL을 붙여넣고 **Run** 버튼을 클릭하세요.

```sql
-- memos 테이블: 기존 Memo 인터페이스와 1:1 매핑
CREATE TABLE memos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'personal',
  tags TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RLS 활성화 후 익명 접근 정책
ALTER TABLE memos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anonymous access" ON memos FOR ALL USING (true) WITH CHECK (true);
```

## 3단계: Anon Key 설정

1. **[API Settings](https://supabase.com/dashboard/project/wayoeuslmgjbnewgfaqy/settings/api)** 로 이동
2. **anon public** 키를 복사
3. `.env.local`의 `NEXT_PUBLIC_SUPABASE_ANON_KEY=` 에 붙여넣기

## 완료 확인

- `Table Editor`에서 `memos` 테이블이 보이면 성공입니다.
- 앱 실행: `npm run dev` → 메모 CRUD가 Supabase와 연동됩니다.
