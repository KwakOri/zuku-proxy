// 환경 변수를 가장 먼저 로드 (다른 모든 import보다 먼저!)
import dotenv from 'dotenv';
dotenv.config();

import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import alimtalkRoutes from './routes/alimtalk.routes';
import { authMiddleware } from './middleware/auth.middleware';
import { errorMiddleware } from './middleware/error.middleware';
import { swaggerSpec } from './config/swagger.config';

const app: Express = express();
const port = process.env.PORT || 3000;

// 미들웨어 설정
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger UI 설정
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Zuku Proxy API Documentation',
}));

// 기본 라우트
app.get('/', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Zuku Proxy API Server - Kakao Alimtalk',
    version: '1.0.0',
    description: 'API server for sending Kakao Alimtalk messages via Sendon',
    endpoints: {
      health: 'GET /api/alimtalk/health',
      sendProfiles: 'GET /api/alimtalk/send-profiles',
      templates: 'GET /api/alimtalk/templates',
      templateDetail: 'GET /api/alimtalk/templates/:templateId',
      sendAlimtalk: 'POST /api/alimtalk/send',
      weeklyReport: 'POST /api/alimtalk/weekly-report',
      bulkWeeklyReport: 'POST /api/alimtalk/weekly-report/bulk',
    },
    documentation: {
      swagger: `${req.protocol}://${req.get('host')}/api-docs`,
      github: 'https://github.com/your-repo/zuku-proxy',
    },
  });
});

// API 라우트 (모든 엔드포인트 인증 필요)
app.use('/api/alimtalk', authMiddleware, alimtalkRoutes);

// 에러 핸들링 미들웨어
app.use(errorMiddleware);

// 서버 시작
app.listen(port, () => {
  console.log(`✅ Server is running on port ${port}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔑 API authentication: ${process.env.API_KEY ? 'enabled' : 'disabled'}`);
  console.log(`📚 API Documentation: http://localhost:${port}/api-docs`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  process.exit(0);
});
