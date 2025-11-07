/**
 * Sendon 알림톡 API 타입 정의
 * API 문서: https://sdk.sendon.io/
 */

export interface SendonConfig {
  userId: string; // Sendon 계정 ID
  apiKey: string; // Sendon API KEY
  sendProfileId: string; // 카카오 비즈니스 채널 ID
  baseUrl: string; // API 베이스 URL (기본: https://api.sendon.io/v2)
}

// 템플릿 관련 타입
export interface KakaoTemplateButton {
  name: string;
  ordering: number;
  type: 'WL' | 'AL' | 'DS' | 'BK' | 'MD' | 'BC' | 'BT' | 'AC';
  urlMobile?: string;
  urlPc?: string;
}

export interface KakaoTemplateComment {
  commentContent: string;
  commentStatus: string;
  commentSeqno: number;
  commentCreateAt: string;
  commentUserName: string;
  regBy: string;
  regDate: string;
  updateBy?: string | null;
  updateDate?: string | null;
}

export interface KakaoTemplate {
  id: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'UNDER_REVIEW';
  profileId: string;
  templateCode: string;
  templateName: string;
  templateMessageType: string;
  templateEmphasizeType: string;
  templateContent: string;
  buttons?: KakaoTemplateButton[];
  fallback?: any | null;
  categoryCode: string;
  securityFlag: boolean;
  kepStatus: string;
  templateTitle?: string | null;
  templateSubtitle?: string | null;
  templateImageName?: string | null;
  templateImageUrl?: string | null;
  templateComments?: KakaoTemplateComment[];
  isDeleted: boolean;
  templateAd?: string | null;
  templateExtra?: string | null;
  createdAt: string;
  updatedAt: string;
  syncedAt: string;
  lastUsedAt?: string | null;
}

export interface TemplateListResponse {
  code: number;
  message: string;
  data?: {
    templates: KakaoTemplate[];
    total?: number;
  };
}

export interface TemplateDetailResponse {
  code: number;
  message: string;
  data?: KakaoTemplate;
}

// 채널(발신 프로필) 관련 타입
export interface SendProfile {
  id: string;
  name: string;
  phoneNumber?: string;
  categoryCode?: string;
  status?: string;
  createdAt?: string;
}

export interface SendProfileListResponse {
  code: number;
  message: string;
  data?: {
    sendProfiles: SendProfile[];
    total?: number;
  };
}

// 알림톡 발송 관련 타입
export interface AlimtalkButton {
  type: 'WL' | 'AL' | 'DS' | 'BK' | 'MD' | 'BC' | 'BT' | 'AC';
  name: string;
  url_mobile?: string;
  url_pc?: string;
  scheme_ios?: string;
  scheme_android?: string;
}

export interface FallbackConfig {
  fallbackType: 'NONE' | 'TEMPLATE' | 'CUSTOM';
  sender?: string; // 발신번호 (CUSTOM 시 필수)
  content?: string; // 메시지 내용 (CUSTOM 시 필수)
  isAd?: boolean; // 광고성 여부
  messageType?: 'SMS' | 'LMS' | 'MMS'; // 문자 유형
}

export interface AlimtalkRecipient {
  phone: string; // 수신자 전화번호 (하이픈 없이 숫자만)
  variables?: Record<string, string>; // 템플릿 변수 (버튼 파라미터 포함)
}

export interface AlimtalkRequest {
  sendProfileId: string; // 채널 ID
  templateId: string; // 템플릿 ID
  to: string[] | AlimtalkRecipient[]; // 수신자 (문자열 배열 또는 객체 배열)
  reservation?: string; // 예약 전송 시간 (ISO8601 형식)
  fallback?: FallbackConfig; // 대체 발송 설정
  useCredit?: boolean; // 포인트 사용 우선순위
}

export interface AlimtalkResponse {
  code: number;
  message: string;
  data?: {
    groupId: string; // 발송 그룹 ID
  };
}

export interface WeeklyReportData {
  studentName: string;
  parentPhone: string;
  weekNumber: number;
  attendance: string;
  homework: string;
  classProgress: string;
  teacherComment: string;
  nextWeekPlan: string;
}
