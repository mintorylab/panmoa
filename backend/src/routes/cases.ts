import { Router } from 'express';
import { createCase, getCases } from '../controllers/caseController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// 사건 등록 (인증 필요)
router.post('/', authenticateToken, createCase);

// 사건 목록 조회 (공개)
router.get('/', getCases);

// 사건 상세 조회 (공개)
router.get('/:id', getCases);

export default router; 