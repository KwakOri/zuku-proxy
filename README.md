# Zuku Proxy - 카카오톡 알림톡 API 서버

학원 주간 보고서를 학부모님들께 카카오톡 알림톡으로 전송하는 API 서버입니다.
Vercel 배포 환경에서 고정 IP를 제공할 수 없는 문제를 해결하기 위해 fly.io에 배포하여 사용합니다.

## 주요 기능

- ✅ Sendon API를 통한 카카오톡 알림톡 전송
- ✅ 템플릿 목록 및 상세 조회
- ✅ 주간 보고서 단일/일괄 전송 기능
- ✅ API 키 기반 인증
- ✅ 고정 IP 지원 (fly.io)
- ✅ TypeScript 타입 안정성
- ✅ Swagger UI를 통한 API 문서 및 테스트 환경 제공

## 기술 스택

- **Runtime**: Node.js 20
- **Framework**: Express.js
- **Language**: TypeScript
- **Deployment**: fly.io
- **API Integration**: Sendon (카카오톡 메시지 중개)

## 프로젝트 구조

```
src/
├── index.ts                 # 메인 서버 파일
├── config/
│   └── swagger.config.ts   # Swagger/OpenAPI 설정
├── routes/
│   └── alimtalk.routes.ts  # 알림톡 라우트 (Swagger 주석 포함)
├── services/
│   └── sendon.service.ts   # Sendon API 서비스
├── middleware/
│   ├── auth.middleware.ts  # API 인증 미들웨어
│   └── error.middleware.ts # 에러 핸들링
├── types/
│   └── sendon.types.ts     # 타입 정의
└── utils/                   # 유틸리티 함수
```

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example` 파일을 복사하여 `.env` 파일을 생성하고 필요한 값을 입력하세요:

```bash
cp .env.example .env
```

필수 환경 변수:
- `API_KEY`: API 인증을 위한 키 (클라이언트에서 사용)
- `SENDON_USER_ID`: Sendon 계정 ID
- `SENDON_API_KEY`: Sendon API 키
- `SENDON_SEND_PROFILE_ID`: 카카오 비즈니스 채널 ID

### 3. 개발 서버 실행

```bash
npm run dev
```

서버가 실행되면 다음 URL에서 접근할 수 있습니다:
- **API 서버**: http://localhost:3000
- **Swagger UI**: http://localhost:3000/api-docs

### 4. 프로덕션 빌드

```bash
npm run build
npm start
```

## API 문서

### Swagger UI

API를 쉽게 테스트하고 문서를 확인할 수 있는 Swagger UI를 제공합니다.

- **로컬**: http://localhost:3000/api-docs
- **프로덕션**: https://your-app.fly.dev/api-docs

Swagger UI에서는:
- 모든 API 엔드포인트 목록 확인
- 각 엔드포인트의 파라미터와 응답 스키마 확인
- 브라우저에서 직접 API 테스트 (Try it out 기능)
- 예제 요청/응답 확인

**인증 방법:**
1. Swagger UI 우측 상단의 🔒 **Authorize** 버튼 클릭
2. `x-api-key` 필드에 API 키 입력
3. **Authorize** 버튼 클릭
4. 이후 모든 요청에 자동으로 인증 헤더가 포함됩니다

## API 엔드포인트

**모든 엔드포인트는 `x-api-key` 헤더를 통한 인증이 필요합니다.**

> 💡 **Tip**: 아래 수동 예시 대신 [Swagger UI](#swagger-ui)를 사용하면 더 쉽게 테스트할 수 있습니다!

### 헬스체크
```http
GET /api/alimtalk/health
Headers:
  x-api-key: your_api_key
```

**응답 예시:**
```json
{
  "success": true,
  "message": "Alimtalk service is running",
  "timestamp": "2024-11-05T12:00:00.000Z"
}
```

---

### 템플릿 목록 조회
```http
GET /api/alimtalk/templates
Headers:
  x-api-key: your_api_key
```

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "templates": [
      {
        "id": "template_001",
        "name": "주간 보고서 템플릿",
        "content": "...",
        "status": "APPROVED"
      }
    ],
    "total": 1
  }
}
```

---

### 템플릿 상세 조회
```http
GET /api/alimtalk/templates/:templateId
Headers:
  x-api-key: your_api_key
```

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "id": "template_001",
    "name": "주간 보고서 템플릿",
    "content": "...",
    "status": "APPROVED",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### 알림톡 전송 (범용)
```http
POST /api/alimtalk/send
Headers:
  x-api-key: your_api_key
  Content-Type: application/json

Body:
{
  "templateId": "template_001",
  "to": [
    {
      "to": "01012345678",
      "variables": {
        "name": "홍길동",
        "message": "테스트 메시지"
      }
    }
  ],
  "fallback": {
    "fallbackType": "NONE"
  }
}
```

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "groupId": "msg_group_12345"
  }
}
```

---

### 주간 보고서 전송 (단일)
```http
POST /api/alimtalk/weekly-report
Headers:
  x-api-key: your_api_key
  Content-Type: application/json

Body:
{
  "templateId": "template_001",
  "reportData": {
    "studentName": "홍길동",
    "parentPhone": "010-1234-5678",
    "weekNumber": 1,
    "attendance": "5일 출석",
    "homework": "모든 과제 제출 완료",
    "classProgress": "영어 문법 Unit 3 완료",
    "teacherComment": "수업 집중도가 높고 이해도가 우수합니다.",
    "nextWeekPlan": "Unit 4 진행 예정"
  },
  "smsSender": "02-1234-5678"  // 선택사항: SMS 대체발송 시 사용
}
```

**템플릿 변수:**
템플릿에서 다음 변수들을 사용할 수 있습니다:
- `#{studentName}`: 학생 이름
- `#{weekNumber}`: 주차
- `#{attendance}`: 출결 현황
- `#{homework}`: 과제 수행
- `#{classProgress}`: 수업 진도
- `#{teacherComment}`: 선생님 코멘트
- `#{nextWeekPlan}`: 다음 주 계획

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "groupId": "msg_group_12345"
  }
}
```

---

### 주간 보고서 일괄 전송
```http
POST /api/alimtalk/weekly-report/bulk
Headers:
  x-api-key: your_api_key
  Content-Type: application/json

Body:
{
  "templateId": "template_001",
  "reports": [
    {
      "studentName": "홍길동",
      "parentPhone": "010-1234-5678",
      "weekNumber": 1,
      "attendance": "5일 출석",
      "homework": "모든 과제 제출 완료",
      "classProgress": "영어 문법 Unit 3 완료",
      "teacherComment": "수업 집중도가 높습니다.",
      "nextWeekPlan": "Unit 4 진행 예정"
    },
    // ... 더 많은 보고서
  ],
  "smsSender": "02-1234-5678"  // 선택사항
}
```

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "success": 10,
    "failed": 0,
    "errors": []
  }
}
```

---

## fly.io 배포

### 1. fly.io CLI 설치

```bash
# macOS
brew install flyctl

# Windows
powershell -Command "iwr https://fly.io/install.ps1 -useb | iex"

# Linux
curl -L https://fly.io/install.sh | sh
```

### 2. fly.io 로그인

```bash
fly auth login
```

### 3. 앱 생성 및 배포

```bash
# 앱 생성 (최초 1회)
fly launch

# 환경 변수 설정
fly secrets set API_KEY="your_api_key"
fly secrets set SENDON_USER_ID="your_user_id"
fly secrets set SENDON_API_KEY="your_sendon_api_key"
fly secrets set SENDON_SEND_PROFILE_ID="your_channel_id"

# 배포
fly deploy

# 고정 IP 할당
fly ips allocate-v4
fly ips allocate-v6
```

### 4. 배포 후 확인

```bash
# 앱 상태 확인
fly status

# 할당된 IP 확인
fly ips list

# 로그 확인
fly logs

# 앱 열기
fly open
```

---

## Sendon 알림톡 설정

### 1. Sendon 가입 및 API 키 발급

1. [Sendon](https://www.sendon.io) 웹사이트 방문
2. 회원가입 및 서비스 신청
3. 사업자 인증 완료
4. API 키 발급 (계정 관리 > API KEY)
5. 발신번호 등록 (선택: SMS 대체발송 시)
6. IP 화이트리스트 등록 (fly.io의 고정 IP 등록)

### 2. 카카오 비즈니스 채널 연동

1. [카카오톡 채널 관리자센터](https://center-pf.kakao.com/)에서 비즈니스 채널 생성
2. Sendon에서 채널 연동
3. 발신 프로필 ID 확인 (sendProfileId)

### 3. 알림톡 템플릿 등록

1. Sendon 관리자 페이지에서 알림톡 템플릿 작성
2. 템플릿 예시:
```
[#{studentName} 학생 주간 보고서 - 제#{weekNumber}주차]

📅 출결 현황
#{attendance}

📝 과제 수행
#{homework}

📚 수업 진도
#{classProgress}

💬 담당 선생님 코멘트
#{teacherComment}

📋 다음 주 계획
#{nextWeekPlan}

항상 저희 학원을 믿고 맡겨주셔서 감사합니다.
```
3. 카카오톡 검수 신청 및 승인 대기
4. 승인된 템플릿 ID를 API 호출 시 사용

---

## Vercel 프로젝트에서 사용 예시

```typescript
// Next.js API 라우트에서 사용
export async function POST(request: Request) {
  const reportData = await request.json();

  const response = await fetch('https://your-app.fly.dev/api/alimtalk/weekly-report', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ZUKU_PROXY_API_KEY!
    },
    body: JSON.stringify({
      templateId: 'your_template_id',
      reportData: {
        studentName: reportData.studentName,
        parentPhone: reportData.parentPhone,
        weekNumber: reportData.weekNumber,
        attendance: reportData.attendance,
        homework: reportData.homework,
        classProgress: reportData.classProgress,
        teacherComment: reportData.teacherComment,
        nextWeekPlan: reportData.nextWeekPlan
      }
    })
  });

  const result = await response.json();
  return Response.json(result);
}
```

---

## 보안 고려사항

- API 키는 반드시 안전하게 관리하세요
- 환경 변수는 절대 코드에 하드코딩하지 마세요
- fly.io secrets를 사용하여 민감한 정보를 관리하세요
- HTTPS를 통해서만 API를 호출하세요
- Sendon에서 IP 화이트리스트를 설정하세요

---

## 문제 해결

### 알림톡 전송 실패
- Sendon API 키와 계정 ID가 올바른지 확인
- 템플릿 ID가 승인된 템플릿인지 확인
- 전화번호 형식이 올바른지 확인 (하이픈 없이 01012345678)
- 템플릿 변수가 정확히 매칭되는지 확인

### 고정 IP 확인
```bash
fly ips list
```

### API 응답 코드
Sendon API는 항상 HTTP 200을 반환하므로, 응답 body의 `code` 필드를 확인하세요:
- `200`: 성공
- `4xx`: 클라이언트 오류 (잘못된 요청)
- `5xx`: 서버 오류

---

## 라이선스

ISC

---

## 문의

문제가 발생하면 이슈를 등록해주세요.
# zuku-proxy
