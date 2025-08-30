'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function Signup() {
  const [userType, setUserType] = useState<'GENERAL' | 'LAWYER' | 'LAWFIRM'>('GENERAL');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [subtitle, setSubtitle] = useState('판례모아에 오신 것을 환영합니다');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [termsAgree, setTermsAgree] = useState({
    required: false,
    privacy: false,
    marketing: false
  });

  const searchParams = useSearchParams();
  const supabase = createClient();
  const from = searchParams?.get('from');

  useEffect(() => {
    switch(from) {
      case 'write-review':
        setSubtitle('후기 작성을 위한 계정을 만들어보세요');
        break;
      case 'bookmark':
        setSubtitle('북마크 기능을 위한 계정을 만들어보세요');
        break;
      case 'like':
        setSubtitle('좋아요 기능을 위한 계정을 만들어보세요');
        break;
      case 'mypage':
        setSubtitle('개인화된 서비스를 위한 계정을 만들어보세요');
        break;
      default:
        setSubtitle('판례모아에 오신 것을 환영합니다');
    }
  }, [from]);

  const handleSocialSignup = async (provider: 'google' | 'kakao') => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: provider === 'kakao' ? 'kakao' : 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          data: {
            user_type: userType
          }
        }
      });
      
      if (error) {
        setError(error.message);
      }
    } catch (error) {
      console.error(`${provider} 회원가입 에러:`, error);
      setError('소셜 회원가입 중 오류가 발생했습니다.');
    }
  };

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (password !== confirmPassword) {
        setError('비밀번호가 일치하지 않습니다.');
        return;
      }

      if (password.length < 6) {
        setError('비밀번호는 최소 6자 이상이어야 합니다.');
        return;
      }

      if (!termsAgree.required || !termsAgree.privacy) {
        setError('필수 약관에 동의해주세요.');
        return;
      }

      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: `${firstName} ${lastName}`,
            first_name: firstName,
            last_name: lastName,
            user_type: userType,
          }
        }
      });

      if (error) {
        setError(error.message);
      } else {
        setMessage('회원가입이 완료되었습니다. 이메일을 확인해 주세요.');
      }
    } catch (error) {
      console.error('회원가입 에러:', error);
      setError('회원가입 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const getUserTypeLabel = (type: string) => {
    switch(type) {
      case 'GENERAL': return '일반 사용자';
      case 'LAWYER': return '변호사';
      case 'LAWFIRM': return '로펌';
      default: return type;
    }
  };

  const isProfessional = userType === 'LAWYER' || userType === 'LAWFIRM';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-600 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-3xl font-bold hover:opacity-80 transition-opacity">
              판례모아
            </Link>
            <Link 
              href="/" 
              className="text-white font-medium px-4 py-2 border-2 border-white/30 rounded-3xl hover:bg-white/10 hover:border-white/50 transition-all"
            >
              ← 홈으로
            </Link>
          </div>
        </div>
      </header>

      {/* Signup Section */}
      <section className="flex-1 flex items-center justify-center py-12">
        <div className="bg-white rounded-3xl shadow-2xl p-12 w-full max-w-2xl mx-4">
          {/* Signup Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-blue-900 mb-2">회원가입</h1>
            <p className="text-gray-600">{subtitle}</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {message && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
              {message}
            </div>
          )}

          <form onSubmit={handleEmailSignup} className="space-y-8">
            {/* User Type Selection */}
            <div>
              <label className="block text-gray-700 font-semibold mb-4">
                사용자 유형을 선택해주세요
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'GENERAL', icon: '👤', name: '일반 사용자', desc: '소송 경험자' },
                  { value: 'LAWYER', icon: '⚖️', name: '변호사', desc: '법무 전문가' },
                  { value: 'LAWFIRM', icon: '🏢', name: '로펌', desc: '법무법인' }
                ].map((type) => (
                  <label key={type.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="userType"
                      value={type.value}
                      checked={userType === type.value}
                      onChange={(e) => setUserType(e.target.value as any)}
                      className="hidden"
                    />
                    <div className={`p-4 rounded-xl border-2 text-center transition-all ${
                      userType === type.value 
                        ? 'border-blue-500 bg-blue-50 text-blue-900' 
                        : 'border-gray-200 hover:border-blue-300'
                    }`}>
                      <div className="text-2xl mb-2">{type.icon}</div>
                      <div className="font-semibold text-sm">{type.name}</div>
                      <div className="text-xs text-gray-500 mt-1">{type.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Professional Verification Section */}
            {isProfessional && (
              <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-blue-900 mb-2">
                    {userType === 'LAWYER' ? '변호사 인증' : '로펌 인증'}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    전문가 서비스 이용을 위해 {userType === 'LAWYER' ? '변호사' : '로펌'} 인증이 필요합니다.
                  </p>
                </div>

                <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 mb-4">
                  <div className="flex gap-4">
                    <div className="text-2xl mt-1">⚠️</div>
                    <div>
                      <h4 className="font-semibold text-yellow-800 mb-2">인증 안내</h4>
                      <ul className="text-sm text-yellow-800 space-y-1">
                        <li>• {userType === 'LAWYER' ? '변호사 자격증' : '사업자등록증'} 사본이 필요합니다</li>
                        <li>• 인증 완료까지 1-2일 소요됩니다</li>
                        <li>• 인증 전까지는 일반 회원으로 서비스 이용 가능합니다</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      {userType === 'LAWYER' ? '변호사 자격증' : '사업자등록증'} <span className="text-red-500">*</span>
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                      <div className="text-4xl mb-2">📄</div>
                      <div className="text-gray-600 font-medium">
                        파일을 업로드하거나 드래그하세요
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        JPG, PNG, PDF 파일 (최대 5MB)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Social Signup */}
            <div>
              <h3 className="text-center text-gray-700 font-semibold mb-4">
                소셜 계정으로 간편 가입
              </h3>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => handleSocialSignup('google')}
                  className="w-full flex items-center justify-center gap-3 p-4 border-2 border-blue-500 text-blue-500 rounded-xl font-semibold hover:bg-blue-500 hover:text-white transform hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-xl">🅖</span>
                  <span>Google로 계속하기</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialSignup('kakao')}
                  className="w-full flex items-center justify-center gap-3 p-4 bg-yellow-400 border-2 border-yellow-400 text-black rounded-xl font-semibold hover:bg-yellow-300 transform hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-xl">💬</span>
                  <span>카카오로 계속하기</span>
                </button>
                <button
                  type="button"
                  onClick={() => alert('네이버 로그인은 곧 제공될 예정입니다.')}
                  className="w-full flex items-center justify-center gap-3 p-4 bg-green-500 border-2 border-green-500 text-white rounded-xl font-semibold hover:bg-green-400 transform hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-xl">🅝</span>
                  <span>네이버로 계속하기</span>
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="relative text-center my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative bg-white px-4">
                <span className="text-gray-500">또는</span>
              </div>
            </div>

            {/* Email Signup Form */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-gray-700 font-medium mb-2">
                    성
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="김"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-gray-700 font-medium mb-2">
                    이름
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="철수"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                  이메일
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="이메일을 입력하세요"
                />
              </div>
              
              <div>
                <label htmlFor="password" className="block text-gray-700 font-medium mb-2">
                  비밀번호
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="비밀번호를 입력하세요"
                />
              </div>
              
              <div>
                <label htmlFor="confirmPassword" className="block text-gray-700 font-medium mb-2">
                  비밀번호 확인
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="비밀번호를 다시 입력하세요"
                />
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={termsAgree.required}
                    onChange={(e) => setTermsAgree(prev => ({ ...prev, required: e.target.checked }))}
                    className="w-5 h-5 mt-0.5"
                  />
                  <div className="text-sm">
                    <span className="font-medium text-gray-700">[필수]</span>
                    <span className="text-gray-600"> 이용약관 및 개인정보처리방침에 동의합니다.</span>
                    <button 
                      type="button"
                      className="text-blue-600 underline ml-1 hover:text-blue-800"
                      onClick={() => alert('이용약관 보기')}
                    >
                      보기
                    </button>
                  </div>
                </label>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={termsAgree.privacy}
                    onChange={(e) => setTermsAgree(prev => ({ ...prev, privacy: e.target.checked }))}
                    className="w-5 h-5 mt-0.5"
                  />
                  <div className="text-sm">
                    <span className="font-medium text-gray-700">[필수]</span>
                    <span className="text-gray-600"> 개인정보 수집 및 이용에 동의합니다.</span>
                    <button 
                      type="button"
                      className="text-blue-600 underline ml-1 hover:text-blue-800"
                      onClick={() => alert('개인정보처리방침 보기')}
                    >
                      보기
                    </button>
                  </div>
                </label>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={termsAgree.marketing}
                    onChange={(e) => setTermsAgree(prev => ({ ...prev, marketing: e.target.checked }))}
                    className="w-5 h-5 mt-0.5"
                  />
                  <div className="text-sm">
                    <span className="text-gray-600">[선택] 마케팅 정보 수신에 동의합니다.</span>
                  </div>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-900 text-white py-4 rounded-lg font-semibold hover:bg-blue-800 transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? '가입 중...' : '회원가입'}
            </button>
          </form>

          {/* Footer Links */}
          <div className="text-center mt-8 pt-8 border-t border-gray-100">
            <p className="text-gray-500">
              이미 계정이 있으신가요?{' '}
              <Link 
                href={from ? `/login?from=${from}` : '/login'}
                className="text-blue-900 font-semibold hover:underline"
              >
                로그인
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}