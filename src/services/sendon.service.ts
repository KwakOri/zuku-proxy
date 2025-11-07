import axios, { AxiosInstance } from 'axios';
import type {
  SendonConfig,
  AlimtalkRequest,
  AlimtalkResponse,
  AlimtalkRecipient,
  WeeklyReportData,
  TemplateListResponse,
  TemplateDetailResponse,
  SendProfileListResponse,
} from '../types/sendon.types';

export class SendonService {
  private axiosInstance: AxiosInstance;
  private config: SendonConfig;

  constructor(config: SendonConfig) {
    // 필수 환경 변수 검증
    if (!config.userId || !config.apiKey || !config.sendProfileId) {
      throw new Error(
        'Sendon 설정이 올바르지 않습니다. .env 파일에 다음 환경 변수를 설정해주세요:\n' +
        '- SENDON_USER_ID (현재: ' + (config.userId || '미설정') + ')\n' +
        '- SENDON_API_KEY (현재: ' + (config.apiKey ? '설정됨' : '미설정') + ')\n' +
        '- SENDON_SEND_PROFILE_ID (현재: ' + (config.sendProfileId || '미설정') + ')'
      );
    }

    this.config = config;

    // Basic Auth 생성: base64(userId:apiKey)
    const credentials = `${config.userId}:${config.apiKey}`;
    const base64Credentials = Buffer.from(credentials).toString('base64');

    this.axiosInstance = axios.create({
      baseURL: config.baseUrl,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${base64Credentials}`,
      },
    });
  }

  /**
   * 채널(발신 프로필) 목록 조회
   */
  async getSendProfiles(): Promise<SendProfileListResponse> {
    try {
      const url = '/messages/kakao/send-profiles';
      console.log('📱 채널 조회 URL:', `${this.axiosInstance.defaults.baseURL}${url}`);

      const response = await this.axiosInstance.get<any>(url);

      // 실제 응답 구조 확인을 위한 로깅
      console.log('📱 Sendon API 채널 응답:', JSON.stringify(response.data, null, 2));

      // Sendon API는 항상 200 응답을 반환하므로 code를 체크해야 함
      if (response.data.code && response.data.code !== 200) {
        throw new Error(`채널 조회 실패: ${response.data.message}`);
      }

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('❌ Sendon API 에러 응답:', error.response?.data);
        throw new Error(
          `Sendon API 오류: ${error.response?.data?.message || error.message}`
        );
      }
      throw error;
    }
  }

  /**
   * 템플릿 목록 조회
   */
  async getTemplates(): Promise<TemplateListResponse> {
    try {
      // 모든 템플릿 조회 (상태 필터 없이)
      const url = `/messages/kakao/send-profiles/${this.config.sendProfileId}/templates`;
      console.log('📋 요청 URL:', `${this.axiosInstance.defaults.baseURL}${url}`);
      console.log('📋 sendProfileId:', this.config.sendProfileId);

      const response = await this.axiosInstance.get<any>(url);

      // 실제 응답 구조 확인을 위한 로깅
      console.log('📋 Sendon API 원본 응답:', JSON.stringify(response.data, null, 2));
      console.log('📋 응답 타입:', typeof response.data);
      console.log('📋 응답 키들:', Object.keys(response.data));

      // Sendon API는 항상 200 응답을 반환하므로 code를 체크해야 함
      if (response.data.code && response.data.code !== 200) {
        throw new Error(`템플릿 조회 실패: ${response.data.message}`);
      }

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('❌ Sendon API 에러 응답:', error.response?.data);
        throw new Error(
          `Sendon API 오류: ${error.response?.data?.message || error.message}`
        );
      }
      throw error;
    }
  }

  /**
   * 특정 템플릿 상세 조회
   */
  async getTemplate(templateId: string): Promise<TemplateDetailResponse> {
    try {
      const response = await this.axiosInstance.get<TemplateDetailResponse>(
        `/messages/kakao/send-profiles/${this.config.sendProfileId}/templates/${templateId}`
      );

      if (response.data.code !== 200) {
        throw new Error(`템플릿 조회 실패: ${response.data.message}`);
      }

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Sendon API 오류: ${error.response?.data?.message || error.message}`
        );
      }
      throw error;
    }
  }

  /**
   * 알림톡 전송
   */
  async sendAlimtalk(request: AlimtalkRequest): Promise<AlimtalkResponse> {
    try {
      const url = '/messages/kakao/alim-talk';
      console.log('📤 알림톡 전송 원본 요청 데이터:', JSON.stringify(request, null, 2));

      // variables의 키를 #{키} 형식으로 변환
      const processedRequest = { ...request };
      if (Array.isArray(processedRequest.to) && processedRequest.to.length > 0) {
        const firstItem = processedRequest.to[0];
        // 객체 배열인 경우 (variables 포함)
        if (typeof firstItem === 'object' && 'phone' in firstItem) {
          processedRequest.to = (processedRequest.to as AlimtalkRecipient[]).map(recipient => {
            if (recipient.variables) {
              // variables의 모든 키에 #{} 추가
              const transformedVariables: Record<string, string> = {};
              Object.entries(recipient.variables).forEach(([key, value]) => {
                // 이미 #{...} 형식이 아닌 경우에만 추가
                const transformedKey = key.startsWith('#{') ? key : `#{${key}}`;
                transformedVariables[transformedKey] = String(value);
              });
              return {
                ...recipient,
                variables: transformedVariables,
              };
            }
            return recipient;
          });
        }
      }

      console.log('📤 알림톡 전송 변환된 요청 데이터:', JSON.stringify(processedRequest, null, 2));

      const response = await this.axiosInstance.post<AlimtalkResponse>(
        url,
        processedRequest
      );

      console.log('📥 알림톡 전송 응답:', JSON.stringify(response.data, null, 2));

      // Sendon API는 항상 200 응답을 반환하므로 code를 체크해야 함
      if (response.data.code !== 200) {
        throw new Error(`알림톡 전송 실패: ${response.data.message}`);
      }

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('❌ 알림톡 전송 에러 - 상태 코드:', error.response?.status);
        console.error('❌ 알림톡 전송 에러 - 응답 데이터:', JSON.stringify(error.response?.data, null, 2));
        console.error('❌ 알림톡 전송 에러 - 요청 데이터:', JSON.stringify(request, null, 2));
        throw new Error(
          `Sendon API 오류: ${error.response?.data?.message || error.message}`
        );
      }
      throw error;
    }
  }

  /**
   * 주간 보고서 알림톡 전송
   */
  async sendWeeklyReport(
    data: WeeklyReportData,
    templateId: string,
    smsSender?: string
  ): Promise<AlimtalkResponse> {
    console.log('📝 주간 보고서 데이터:', JSON.stringify(data, null, 2));
    console.log('📝 템플릿 ID:', templateId);
    console.log('📝 SMS 발신자:', smsSender);

    // 전화번호 포맷팅 (하이픈 제거)
    const formattedPhone = data.parentPhone.replace(/-/g, '');
    console.log('📱 포맷팅된 전화번호:', formattedPhone);

    // 템플릿 변수 설정
    const variables = {
      studentName: data.studentName,
      weekNumber: data.weekNumber.toString(),
      attendance: data.attendance,
      homework: data.homework,
      classProgress: data.classProgress,
      teacherComment: data.teacherComment,
      nextWeekPlan: data.nextWeekPlan,
    };
    console.log('📋 템플릿 변수:', JSON.stringify(variables, null, 2));

    const request: AlimtalkRequest = {
      sendProfileId: this.config.sendProfileId,
      templateId: templateId,
      to: [
        {
          phone: formattedPhone,
          variables: variables,
        },
      ],
      // SMS 대체 발송 설정 (선택 사항)
      fallback: smsSender
        ? {
            fallbackType: 'CUSTOM',
            sender: smsSender,
            content: `[${data.studentName} 학생 주간 보고서 - 제${data.weekNumber}주차]\n\n출결: ${data.attendance}\n과제: ${data.homework}\n진도: ${data.classProgress}\n코멘트: ${data.teacherComment}\n다음 주: ${data.nextWeekPlan}`,
            isAd: false,
            messageType: 'LMS',
          }
        : {
            fallbackType: 'NONE',
          },
    };

    console.log('🔧 생성된 알림톡 요청:', JSON.stringify(request, null, 2));

    return this.sendAlimtalk(request);
  }

  /**
   * 여러 학생에게 일괄 전송
   */
  async sendBulkWeeklyReports(
    reports: WeeklyReportData[],
    templateId: string,
    smsSender?: string
  ): Promise<{ success: number; failed: number; errors: any[] }> {
    const results = {
      success: 0,
      failed: 0,
      errors: [] as any[],
    };

    for (const report of reports) {
      try {
        await this.sendWeeklyReport(report, templateId, smsSender);
        results.success++;
        // API Rate Limiting을 고려한 딜레이 (선택 사항)
        await new Promise((resolve) => setTimeout(resolve, 100));
      } catch (error) {
        results.failed++;
        results.errors.push({
          studentName: report.studentName,
          phone: report.parentPhone,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    }

    return results;
  }
}
