import { Request, Response } from 'express';
import { PrismaClient } from '../generated/prisma';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import OpenAI from 'openai';

const prisma = new PrismaClient();

// OpenAI 클라이언트 초기화
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 파일 업로드 설정
const upload = multer({
  dest: 'uploads/cases/',
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.pdf', '.doc', '.docx', '.txt'];
    const ext = path.extname(file.originalname).toLowerCase();
    
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('지원하지 않는 파일 형식입니다.'), false);
    }
  },
});

// 사건 등록
export const createCase = async (req: Request, res: Response) => {
  try {
    const { caseNumber, title, court, judgmentDate, caseType } = req.body;
    const authorId = req.user?.id;

    if (!authorId) {
      return res.status(401).json({ error: '인증이 필요합니다.' });
    }

    const newCase = await prisma.case.create({
      data: {
        caseNumber,
        title,
        court,
        judgmentDate: new Date(judgmentDate),
        caseType,
        category: 'CIVIL',
        result: '승소',
        authorId,
      },
    });

    res.status(201).json({
      message: '사건이 성공적으로 등록되었습니다.',
      case: newCase,
    });
  } catch (error) {
    console.error('사건 등록 오류:', error);
    res.status(500).json({ error: '사건 등록 중 오류가 발생했습니다.' });
  }
};

// 사건 목록 조회
export const getCases = async (req: Request, res: Response) => {
  try {
    const cases = await prisma.case.findMany({
      where: { status: 'PUBLISHED' },
      include: {
        author: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ cases });
  } catch (error) {
    console.error('사건 목록 조회 오류:', error);
    res.status(500).json({ error: '사건 목록 조회 중 오류가 발생했습니다.' });
  }
};

// 사건 상세 조회
export const getCaseById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const caseData = await prisma.case.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            lawOffice: true,
            pageId: true,
            bio: true,
            avatar: true,
          },
        },
        caseLawyers: {
          include: {
            lawyer: {
              select: {
                id: true,
                name: true,
                lawOffice: true,
                pageId: true,
                bio: true,
                avatar: true,
              },
            },
          },
        },
        originalFile: true,
        attachments: true,
        comments: {
          where: { status: 'PUBLISHED' },
          include: {
            author: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
            replies: {
              include: {
                author: {
                  select: {
                    id: true,
                    name: true,
                    avatar: true,
                  },
                },
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: {
            likes: true,
            bookmarks: true,
            comments: true,
          },
        },
      },
    });

    if (!caseData) {
      return res.status(404).json({ error: '사건을 찾을 수 없습니다.' });
    }

    // 조회수 증가
    await prisma.case.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    res.json({ case: caseData });
  } catch (error) {
    console.error('사건 조회 오류:', error);
    res.status(500).json({ error: '사건 조회 중 오류가 발생했습니다.' });
  }
};

// 사건 수정
export const updateCase = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: '인증이 필요합니다.' });
    }

    // 권한 확인
    const existingCase = await prisma.case.findUnique({
      where: { id },
      include: {
        caseLawyers: true,
      },
    });

    if (!existingCase) {
      return res.status(404).json({ error: '사건을 찾을 수 없습니다.' });
    }

    const isAuthor = existingCase.authorId === userId;
    const isCollaborator = existingCase.caseLawyers.some(
      (cl) => cl.lawyerId === userId
    );

    if (!isAuthor && !isCollaborator) {
      return res.status(403).json({ error: '수정 권한이 없습니다.' });
    }

    const {
      title,
      court,
      judgmentDate,
      result,
      overview,
      quote,
      points,
      issues,
      content,
      commentary,
      tags,
      privacy,
      collaborationLawyers,
    } = req.body;

    const updatedCase = await prisma.$transaction(async (tx) => {
      // 사건 정보 업데이트
      const updated = await tx.case.update({
        where: { id },
        data: {
          ...(title && { title }),
          ...(court && { court }),
          ...(judgmentDate && { judgmentDate: new Date(judgmentDate) }),
          ...(result && { result }),
          ...(overview !== undefined && { overview }),
          ...(quote !== undefined && { quote }),
          ...(points !== undefined && { points }),
          ...(issues !== undefined && { issues }),
          ...(content !== undefined && { content }),
          ...(commentary !== undefined && { commentary }),
          ...(tags && { tags }),
          ...(privacy && { privacy }),
        },
      });

      // 협업 변호사 업데이트 (주 담당자만 가능)
      if (isAuthor && collaborationLawyers !== undefined) {
        // 기존 협업 변호사 삭제
        await tx.caseLawyer.deleteMany({
          where: {
            caseId: id,
            role: 'COLLABORATION',
          },
        });

        // 새로운 협업 변호사 추가
        if (collaborationLawyers.length > 0) {
          const collaborationData = collaborationLawyers.map((lawyerId: string) => ({
            caseId: id,
            lawyerId,
            role: 'COLLABORATION' as const,
          }));

          await tx.caseLawyer.createMany({
            data: collaborationData,
          });
        }
      }

      return updated;
    });

    // 업데이트된 사건 정보 조회
    const caseWithRelations = await prisma.case.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            lawOffice: true,
            pageId: true,
          },
        },
        caseLawyers: {
          include: {
            lawyer: {
              select: {
                id: true,
                name: true,
                lawOffice: true,
                pageId: true,
              },
            },
          },
        },
      },
    });

    res.json({
      message: '사건이 성공적으로 수정되었습니다.',
      case: caseWithRelations,
    });
  } catch (error) {
    console.error('사건 수정 오류:', error);
    res.status(500).json({ error: '사건 수정 중 오류가 발생했습니다.' });
  }
};

// 사건 삭제
export const deleteCase = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: '인증이 필요합니다.' });
    }

    // 권한 확인 (작성자만 삭제 가능)
    const existingCase = await prisma.case.findUnique({
      where: { id },
    });

    if (!existingCase) {
      return res.status(404).json({ error: '사건을 찾을 수 없습니다.' });
    }

    if (existingCase.authorId !== userId) {
      return res.status(403).json({ error: '삭제 권한이 없습니다.' });
    }

    // Soft delete (상태를 DELETED로 변경)
    await prisma.case.update({
      where: { id },
      data: { status: 'DELETED' },
    });

    res.json({ message: '사건이 성공적으로 삭제되었습니다.' });
  } catch (error) {
    console.error('사건 삭제 오류:', error);
    res.status(500).json({ error: '사건 삭제 중 오류가 발생했습니다.' });
  }
};

// 파일 업로드
export const uploadFile = [
  upload.single('file'),
  async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: '파일이 업로드되지 않았습니다.' });
      }

      const { caseId } = req.body;
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({ error: '인증이 필요합니다.' });
      }

      // 파일 정보를 데이터베이스에 저장
      const originalFile = await prisma.originalFile.create({
        data: {
          caseId,
          fileName: req.file.filename,
          originalName: req.file.originalname,
          filePath: req.file.path,
          fileSize: req.file.size,
          mimeType: req.file.mimetype,
        },
      });

      res.json({
        message: '파일이 성공적으로 업로드되었습니다.',
        file: originalFile,
      });
    } catch (error) {
      console.error('파일 업로드 오류:', error);
      res.status(500).json({ error: '파일 업로드 중 오류가 발생했습니다.' });
    }
  },
];

// AI 정보 추출 (GPT 활용)
export const extractAIInfo = async (req: Request, res: Response) => {
  try {
    const { fileId, textContent } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: '인증이 필요합니다.' });
    }

    if (!textContent) {
      return res.status(400).json({ error: '분석할 텍스트 내용이 필요합니다.' });
    }

    // GPT-4를 사용한 판결문 분석
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: `당신은 법률 전문가입니다. 판결문을 분석하여 다음 정보를 JSON 형태로 추출해주세요:
          {
            "caseName": "사건명 (일반인이 이해하기 쉬운 제목으로)",
            "caseNumber": "사건번호",
            "judgmentDate": "판결일 (YYYY-MM-DD 형식)",
            "courtName": "법원명",
            "caseType": "사건종류 (형사/민사/행정/가사 중 하나)",
            "result": "사건결과 (승소/패소/무죄/유죄 등)",
            "lawyers": "법정대리인명 (콤마로 구분)",
            "overview": "사건 개요 (일반인 친화적 톤으로 1-2문단)",
            "quote": "가장 중요한 판결문 인용구",
            "points": "이 사건의 특별한 포인트 (3-5개)",
            "issues": "주요 쟁점 (질문형으로 4-6개)",
            "content": "판례 원문의 주요 내용 및 법리 판단"
          }`
        },
        {
          role: "user",
          content: `다음 판결문을 분석해주세요:\n\n${textContent}`
        }
      ],
      temperature: 0.3,
    });

    const aiResponse = completion.choices[0]?.message?.content;
    
    if (!aiResponse) {
      throw new Error('AI 응답이 없습니다.');
    }

    const extractedInfo = JSON.parse(aiResponse);

    // 파일 AI 분석 완료 상태 업데이트
    if (fileId) {
      await prisma.originalFile.update({
        where: { id: fileId },
        data: {
          aiAnalyzed: true,
          aiAnalyzedAt: new Date(),
        },
      });
    }

    res.json({
      message: 'AI 분석이 완료되었습니다.',
      extractedInfo,
    });
  } catch (error) {
    console.error('AI 분석 오류:', error);
    res.status(500).json({ 
      error: 'AI 분석 중 오류가 발생했습니다.',
      details: error instanceof Error ? error.message : '알 수 없는 오류'
    });
  }
};

// 변호사 검색
export const searchLawyers = async (req: Request, res: Response) => {
  try {
    const { q, limit = 10 } = req.query;

    if (!q || typeof q !== 'string' || q.length < 2) {
      return res.json({ lawyers: [] });
    }

    const lawyers = await prisma.user.findMany({
      where: {
        userType: 'LAWYER',
        isActive: true,
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { lawOffice: { contains: q, mode: 'insensitive' } },
          { pageId: { contains: q, mode: 'insensitive' } },
          { email: { contains: q, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        name: true,
        lawOffice: true,
        pageId: true,
        email: true,
        avatar: true,
        experience: true,
        specialties: true,
      },
      take: Number(limit),
      orderBy: { name: 'asc' },
    });

    res.json({ lawyers });
  } catch (error) {
    console.error('변호사 검색 오류:', error);
    res.status(500).json({ error: '변호사 검색 중 오류가 발생했습니다.' });
  }
};

// 태그 목록 조회
export const getTags = async (req: Request, res: Response) => {
  try {
    const { category, popular = false } = req.query;

    const where: any = {};
    if (category) where.category = category;

    const orderBy = popular === 'true' 
      ? { usageCount: 'desc' as const }
      : { name: 'asc' as const };

    const tags = await prisma.tag.findMany({
      where,
      orderBy,
      take: 50,
    });

    res.json({ tags });
  } catch (error) {
    console.error('태그 조회 오류:', error);
    res.status(500).json({ error: '태그 조회 중 오류가 발생했습니다.' });
  }
}; 