import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

// 환경 변수 로드
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// 보안 미들웨어
app.use(helmet());

// CORS 설정 (프론트엔드와 연동)
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Rate Limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15분
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'), // 요청 제한
  message: {
    error: '너무 많은 요청이 발생했습니다. 잠시 후 다시 시도해주세요.'
  }
});
app.use('/api/', limiter);

// 로깅
app.use(morgan('combined'));

// JSON 파싱
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// 정적 파일 제공 (업로드된 파일들)
app.use('/uploads', express.static('uploads'));

// 헬스 체크
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: '판례모아 백엔드 서버가 정상 작동 중입니다.',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API 라우트들
import authRoutes from './routes/auth';
import caseRoutes from './routes/cases';

app.use('/api/auth', authRoutes);
app.use('/api/cases', caseRoutes);

// 나중에 추가할 라우트들
// app.use('/api/users', userRoutes);
// app.use('/api/reviews', reviewRoutes);
// app.use('/api/upload', uploadRoutes);
// app.use('/api/search', searchRoutes);

// 404 에러 핸들링
app.use('*', (req, res) => {
  res.status(404).json({
    error: '요청하신 API 엔드포인트를 찾을 수 없습니다.',
    path: req.originalUrl
  });
});

// 전역 에러 핸들링
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('에러 발생:', err);
  
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'development' 
      ? err.message 
      : '서버 내부 오류가 발생했습니다.',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`🚀 판례모아 백엔드 서버가 포트 ${PORT}에서 실행 중입니다.`);
  console.log(`📱 프론트엔드 연결: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log(`🔧 환경: ${process.env.NODE_ENV || 'development'}`);
  console.log(`⏰ 시작 시간: ${new Date().toLocaleString('ko-KR')}`);
});

export default app; 