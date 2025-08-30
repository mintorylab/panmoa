"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfile = exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const client_1 = require("@prisma/client");
const jwt_1 = require("../utils/jwt");
const prisma = new client_1.PrismaClient();
const register = async (req, res) => {
    try {
        const { email, password, firstName, lastName, name, userType, verification } = req.body;
        // 이메일 중복 확인
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });
        if (existingUser) {
            res.status(400).json({
                error: '이미 사용 중인 이메일입니다.'
            });
            return;
        }
        // 비밀번호 해싱
        const hashedPassword = await bcryptjs_1.default.hash(password, 12);
        // 사용자 생성
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                firstName,
                lastName,
                name,
                userType: userType,
                // 전문가 인증 정보가 있으면 함께 생성
                ...(verification && (userType === 'LAWYER' || userType === 'LAWFIRM') && {
                    verification: {
                        create: {
                            ...verification,
                            status: 'PENDING'
                        }
                    }
                })
            },
            include: {
                verification: true
            }
        });
        // JWT 토큰 생성
        const token = (0, jwt_1.generateToken)({
            userId: user.id,
            email: user.email,
            userType: user.userType
        });
        const response = {
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                userType: user.userType,
                isVerified: user.isVerified
            },
            token,
            expiresIn: process.env.JWT_EXPIRES_IN || '7d'
        };
        res.status(201).json({
            message: '회원가입이 성공적으로 완료되었습니다.',
            data: response
        });
    }
    catch (error) {
        console.error('회원가입 에러:', error);
        res.status(500).json({
            error: '서버 오류가 발생했습니다.'
        });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        // 사용자 조회
        const user = await prisma.user.findUnique({
            where: { email },
            include: {
                verification: true
            }
        });
        if (!user || !user.password) {
            res.status(401).json({
                error: '이메일 또는 비밀번호가 올바르지 않습니다.'
            });
            return;
        }
        // 비밀번호 확인
        const isPasswordValid = await bcryptjs_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            res.status(401).json({
                error: '이메일 또는 비밀번호가 올바르지 않습니다.'
            });
            return;
        }
        // 계정 활성화 확인
        if (!user.isActive) {
            res.status(401).json({
                error: '비활성화된 계정입니다.'
            });
            return;
        }
        // 마지막 로그인 시간 업데이트
        await prisma.user.update({
            where: { id: user.id },
            data: { lastLoginAt: new Date() }
        });
        // JWT 토큰 생성
        const token = (0, jwt_1.generateToken)({
            userId: user.id,
            email: user.email,
            userType: user.userType
        });
        const response = {
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                userType: user.userType,
                isVerified: user.isVerified
            },
            token,
            expiresIn: process.env.JWT_EXPIRES_IN || '7d'
        };
        res.json({
            message: '로그인이 성공적으로 완료되었습니다.',
            data: response
        });
    }
    catch (error) {
        console.error('로그인 에러:', error);
        res.status(500).json({
            error: '서버 오류가 발생했습니다.'
        });
    }
};
exports.login = login;
const getProfile = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: '인증이 필요합니다.'
            });
            return;
        }
        const user = await prisma.user.findUnique({
            where: { id: req.user.userId },
            include: {
                verification: true,
                _count: {
                    select: {
                        reviews: true,
                        cases: true,
                        comments: true
                    }
                }
            }
        });
        if (!user) {
            res.status(404).json({
                error: '사용자를 찾을 수 없습니다.'
            });
            return;
        }
        res.json({
            message: '프로필 조회 성공',
            data: {
                id: user.id,
                email: user.email,
                name: user.name,
                userType: user.userType,
                bio: user.bio,
                avatar: user.avatar,
                phone: user.phone,
                location: user.location,
                isVerified: user.isVerified,
                verification: user.verification,
                stats: user._count,
                createdAt: user.createdAt
            }
        });
    }
    catch (error) {
        console.error('프로필 조회 에러:', error);
        res.status(500).json({
            error: '서버 오류가 발생했습니다.'
        });
    }
};
exports.getProfile = getProfile;
//# sourceMappingURL=authController.js.map