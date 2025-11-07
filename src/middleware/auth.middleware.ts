import { Request, Response, NextFunction } from 'express';

/**
 * API 키 인증 미들웨어
 */
export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const apiKey = req.headers['x-api-key'] as string;
  const expectedApiKey = process.env.API_KEY;

  if (!expectedApiKey) {
    res.status(500).json({
      success: false,
      message: 'Server configuration error',
    });
    return;
  }

  if (!apiKey || apiKey !== expectedApiKey) {
    res.status(401).json({
      success: false,
      message: 'Unauthorized: Invalid API key',
    });
    return;
  }

  next();
};
