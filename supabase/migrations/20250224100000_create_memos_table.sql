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
