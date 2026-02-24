# Supabase 설정

## 1. 테이블 생성

Supabase 대시보드 > SQL Editor에서 다음 SQL 실행:

```sql
-- supabase/migrations/20250224100000_create_memos_table.sql 내용
CREATE TABLE memos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'personal',
  tags TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE memos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anonymous access" ON memos FOR ALL USING (true) WITH CHECK (true);
```

## 2. 환경 변수

`.env.local`에 Supabase anon key 추가:

- Settings > API > Project URL → `NEXT_PUBLIC_SUPABASE_URL`
- Settings > API > anon public → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
