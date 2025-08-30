import { Request, Response, NextFunction } from 'express';
import { verifyToken, extractTokenFromHeader } from '../utils/jwt';
import { JWTPayload } from '../types/auth';

// Express Request에 user 정보 추가
declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
    }
  }
}

export const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const token = extractTokenFromHeader(req.headers.authorization);
    
    if (!token) {
      res.status(401).json({ 
        error: '인증 토큰이 필요합니다.' 
      });
      return;
    }

    const payload = verifyToken(token);
    req.user = payload;
    next();
  } catch (error) {
    res.status(401).json({ 
      error: '유효하지 않은 인증 토큰입니다.' 
    });
  }
};

export const authorizeRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ 
        error: '인증이 필요합니다.' 
      });
      return;
    }

    if (!roles.includes(req.user.userType)) {
      res.status(403).json({ 
        error: '권한이 없습니다.' 
      });
      return;
    }

    next();
  };
}; 