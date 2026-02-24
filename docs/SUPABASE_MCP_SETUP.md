# Supabase MCP 연결 및 마이그레이션 가이드

## 현재 상태

Supabase MCP가 Cursor에 **연결되어 있지 않습니다**. MCP 도구를 사용하려면 먼저 인증을 완료해야 합니다.

## Supabase MCP 연결 방법

### 1단계: Cursor에서 MCP 설정 확인

1. **Cursor** → **Settings** → **Cursor Settings** → **Tools & MCP**
2. `supabase` 서버가 목록에 있는지 확인
3. 상태가 **빨간색(비연결)** 이면 다음 단계로 진행

### 2단계: 인증(로그인) 완료

1. Cursor를 **완전히 종료**한 뒤 다시 실행
2. MCP가 로드되면 Supabase 로그인 **브라우저 창**이 자동으로 뜸
3. Supabase 계정으로 로그인
4. `wayoeuslmgjbnewgfaqy` 프로젝트가 속한 **조직(Organization)** 선택
5. 권한 요청 시 **허용** 클릭

### 3단계: 연결 확인

1. **Settings** → **Tools & MCP**에서 `supabase`가 **초록색(연결됨)** 인지 확인
2. 이 채팅에서 **"Supabase MCP로 memos 테이블 생성하고 마이그레이션 실행해줘"** 라고 다시 요청

---

## 연결 후 실행할 작업

Supabase MCP가 연결되면 다음을 수행합니다:

1. **`apply_migration`** 도구로 `memos` 테이블 생성
   - 마이그레이션 버전: `20250224100000`
   - SQL: `supabase/migrations/20250224100000_create_memos_table.sql` 내용

2. 마이그레이션이 `schema_migrations` 테이블에 기록되어 버전 관리됨

---

## 대안: 수동 마이그레이션

MCP 연결이 어려운 경우:

1. **[Supabase SQL Editor](https://supabase.com/dashboard/project/wayoeuslmgjbnewgfaqy/sql/new)** 에서 아래 SQL 실행
2. `docs/SUPABASE_TABLE_SETUP.md` 참고

또는 **Supabase CLI**:

```bash
supabase login
supabase link --project-ref wayoeuslmgjbnewgfaqy
supabase db push
```
