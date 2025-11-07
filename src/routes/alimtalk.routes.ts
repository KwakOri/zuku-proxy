import { Router, Request, Response } from 'express';
import { SendonService } from '../services/sendon.service';
import type { WeeklyReportData, AlimtalkRequest } from '../types/sendon.types';

const router = Router();

// Sendon 서비스 초기화
const sendonService = new SendonService({
  userId: process.env.SENDON_USER_ID || '',
  apiKey: process.env.SENDON_API_KEY || '',
  sendProfileId: process.env.SENDON_SEND_PROFILE_ID || '',
  baseUrl: process.env.SENDON_BASE_URL || 'https://api.sendon.io/v2',
});

/**
 * @swagger
 * /api/alimtalk/health:
 *   get:
 *     tags:
 *       - Health
 *     summary: 헬스체크
 *     description: API 서버 상태 확인
 *     responses:
 *       200:
 *         description: 서버 정상 작동
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Alimtalk service is running
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       401:
 *         description: 인증 실패
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/health', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Alimtalk service is running',
    timestamp: new Date().toISOString(),
  });
});

/**
 * @swagger
 * /api/alimtalk/send-profiles:
 *   get:
 *     tags:
 *       - Channels
 *     summary: 채널(발신 프로필) 목록 조회
 *     description: 사용 가능한 카카오 비즈니스 채널 목록을 조회합니다
 *     responses:
 *       200:
 *         description: 채널 목록 조회 성공
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     sendProfiles:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                             example: KA01PF2509110743096780FKoZSR2HRA
 *                           name:
 *                             type: string
 *                             example: 학원 채널
 *                           status:
 *                             type: string
 *                             example: ACTIVE
 *                     total:
 *                       type: integer
 *                       example: 1
 *       401:
 *         description: 인증 실패
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: 서버 오류
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/send-profiles', async (req: Request, res: Response) => {
  try {
    const result = await sendonService.getSendProfiles();

    res.json({
      success: true,
      data: result.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

/**
 * @swagger
 * /api/alimtalk/templates:
 *   get:
 *     tags:
 *       - Templates
 *     summary: 템플릿 목록 조회
 *     description: 등록된 모든 알림톡 템플릿 목록을 조회합니다
 *     responses:
 *       200:
 *         description: 템플릿 목록 조회 성공
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TemplateListResponse'
 *       401:
 *         description: 인증 실패
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: 서버 오류
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/templates', async (req: Request, res: Response) => {
  try {
    const result = await sendonService.getTemplates();

    res.json({
      success: true,
      data: result.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

/**
 * @swagger
 * /api/alimtalk/templates/{templateId}:
 *   get:
 *     tags:
 *       - Templates
 *     summary: 템플릿 상세 조회
 *     description: 특정 템플릿의 상세 정보를 조회합니다
 *     parameters:
 *       - in: path
 *         name: templateId
 *         required: true
 *         schema:
 *           type: string
 *         description: 템플릿 ID
 *         example: 351J9e9RAH1GdhPQGVgM8HFpBgA
 *     responses:
 *       200:
 *         description: 템플릿 상세 조회 성공
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Template'
 *       400:
 *         description: 잘못된 요청
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: 인증 실패
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: 서버 오류
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/templates/:templateId', async (req: Request, res: Response) => {
  try {
    const { templateId } = req.params;

    if (!templateId) {
      res.status(400).json({
        success: false,
        message: 'templateId is required',
      });
      return;
    }

    const result = await sendonService.getTemplate(templateId);

    res.json({
      success: true,
      data: result.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

/**
 * @swagger
 * /api/alimtalk/send:
 *   post:
 *     tags:
 *       - Alimtalk
 *     summary: 알림톡 전송 (범용)
 *     description: 알림톡 메시지를 전송합니다
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AlimtalkRequest'
 *           examples:
 *             단일수신자:
 *               value:
 *                 templateId: 351J9e9RAH1GdhPQGVgM8HFpBgA
 *                 to: "01012345678"
 *                 fallback:
 *                   fallbackType: NONE
 *             복수수신자변수포함:
 *               value:
 *                 templateId: 351J9e9RAH1GdhPQGVgM8HFpBgA
 *                 to:
 *                   - to: "01012345678"
 *                     variables:
 *                       name: 홍길동
 *                       message: 테스트 메시지
 *                   - to: "01087654321"
 *                     variables:
 *                       name: 김철수
 *                       message: 테스트 메시지 2
 *                 fallback:
 *                   fallbackType: NONE
 *     responses:
 *       200:
 *         description: 알림톡 전송 성공
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AlimtalkResponse'
 *       400:
 *         description: 잘못된 요청
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: 인증 실패
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: 서버 오류
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/send', async (req: Request, res: Response) => {
  try {
    const alimtalkRequest: AlimtalkRequest = req.body;

    // 필수 필드 검증
    if (!alimtalkRequest.templateId || !alimtalkRequest.to) {
      res.status(400).json({
        success: false,
        message: 'Required fields missing: templateId, to',
      });
      return;
    }

    // sendProfileId가 없으면 환경 변수에서 가져온 값 사용
    if (!alimtalkRequest.sendProfileId) {
      alimtalkRequest.sendProfileId = process.env.SENDON_SEND_PROFILE_ID || '';
    }

    const result = await sendonService.sendAlimtalk(alimtalkRequest);

    res.json({
      success: true,
      data: result.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

/**
 * @swagger
 * /api/alimtalk/weekly-report:
 *   post:
 *     tags:
 *       - Weekly Report
 *     summary: 주간 보고서 전송 (단일)
 *     description: 학원 주간 보고서를 학부모님께 알림톡으로 전송합니다
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/WeeklyReportRequest'
 *           example:
 *             templateId: 351J9e9RAH1GdhPQGVgM8HFpBgA
 *             reportData:
 *               studentName: 홍길동
 *               parentPhone: "010-1234-5678"
 *               weekNumber: 1
 *               attendance: 5일 출석
 *               homework: 모든 과제 제출 완료
 *               classProgress: 영어 문법 Unit 3 완료
 *               teacherComment: 수업 집중도가 높고 이해도가 우수합니다.
 *               nextWeekPlan: Unit 4 진행 예정
 *             smsSender: "02-1234-5678"
 *     responses:
 *       200:
 *         description: 주간 보고서 전송 성공
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AlimtalkResponse'
 *       400:
 *         description: 잘못된 요청
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: 인증 실패
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: 서버 오류
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/weekly-report', async (req: Request, res: Response) => {
  try {
    const {
      reportData,
      templateId,
      smsSender,
    }: {
      reportData: WeeklyReportData;
      templateId: string;
      smsSender?: string;
    } = req.body;

    // 필수 필드 검증
    if (!reportData || !templateId) {
      res.status(400).json({
        success: false,
        message: 'Required fields missing: reportData, templateId',
      });
      return;
    }

    if (!reportData.studentName || !reportData.parentPhone) {
      res.status(400).json({
        success: false,
        message: 'Required report data missing: studentName, parentPhone',
      });
      return;
    }

    const result = await sendonService.sendWeeklyReport(reportData, templateId, smsSender);

    res.json({
      success: true,
      data: result.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

/**
 * @swagger
 * /api/alimtalk/weekly-report/bulk:
 *   post:
 *     tags:
 *       - Weekly Report
 *     summary: 주간 보고서 일괄 전송
 *     description: 여러 학생의 주간 보고서를 한번에 전송합니다
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BulkWeeklyReportRequest'
 *           example:
 *             templateId: 351J9e9RAH1GdhPQGVgM8HFpBgA
 *             reports:
 *               - studentName: 홍길동
 *                 parentPhone: "010-1234-5678"
 *                 weekNumber: 1
 *                 attendance: 5일 출석
 *                 homework: 모든 과제 제출 완료
 *                 classProgress: 영어 문법 Unit 3 완료
 *                 teacherComment: 수업 집중도가 높습니다.
 *                 nextWeekPlan: Unit 4 진행 예정
 *               - studentName: 김철수
 *                 parentPhone: "010-8765-4321"
 *                 weekNumber: 1
 *                 attendance: 5일 출석
 *                 homework: 과제 제출 완료
 *                 classProgress: 수학 Unit 2 완료
 *                 teacherComment: 학습 태도가 우수합니다.
 *                 nextWeekPlan: Unit 3 진행 예정
 *             smsSender: "02-1234-5678"
 *     responses:
 *       200:
 *         description: 일괄 전송 완료
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BulkWeeklyReportResponse'
 *       400:
 *         description: 잘못된 요청
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: 인증 실패
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: 서버 오류
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/weekly-report/bulk', async (req: Request, res: Response) => {
  try {
    const {
      reports,
      templateId,
      smsSender,
    }: {
      reports: WeeklyReportData[];
      templateId: string;
      smsSender?: string;
    } = req.body;

    // 필수 필드 검증
    if (!reports || !Array.isArray(reports) || reports.length === 0) {
      res.status(400).json({
        success: false,
        message: 'reports array is required and must not be empty',
      });
      return;
    }

    if (!templateId) {
      res.status(400).json({
        success: false,
        message: 'templateId is required',
      });
      return;
    }

    const result = await sendonService.sendBulkWeeklyReports(reports, templateId, smsSender);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
