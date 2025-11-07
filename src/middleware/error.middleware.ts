import { Request, Response, NextFunction } from 'express';

/**
 * 에러 핸들링 미들웨어
 */
export const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', err);

  res.status(500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
};
