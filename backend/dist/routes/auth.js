"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authController_1 = require("../controllers/authController");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
// 회원가입
router.post('/register', authController_1.register);
// 로그인
router.post('/login', authController_1.login);
// 프로필 조회 (인증 필요)
router.get('/profile', auth_1.authenticateToken, authController_1.getProfile);
// 로그아웃 (클라이언트에서 토큰 삭제)
router.post('/logout', auth_1.authenticateToken, (req, res) => {
    res.json({
        message: '로그아웃이 완료되었습니다.',
        data: null
    });
});
exports.default = router;
//# sourceMappingURL=auth.js.map