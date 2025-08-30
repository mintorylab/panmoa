export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  name: string;
  userType: 'GENERAL' | 'LAWYER' | 'LAWFIRM';
  
  // 전문가 인증 정보 (선택적)
  verification?: {
    lawyerNumber?: string;
    lawOffice?: string;
    businessNumber?: string;
    firmName?: string;
    representative?: string;
    representativePhone?: string;
  };
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name: string;
    userType: string;
    isVerified: boolean;
  };
  token: string;
  expiresIn: string;
}

export interface JWTPayload {
  userId: string;
  email: string;
  userType: string;
  iat?: number;
  exp?: number;
} 