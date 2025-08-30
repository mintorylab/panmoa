'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [subtitle, setSubtitle] = useState('판례모아의 모든 기능을 이용해보세요');
  const [error, setError] = useState<string | null>(null);
  
  const searchParams = useSearchParams();
  const router = useRouter();
  const supabase = createClient();
  const from = searchParams?.get('from');

  useEffect(() => {
    switch(from) {
      case 'write-review':
        setSubtitle('후기 작성을 위해 로그인이 필요합니다');
        break;
      case 'bookmark':
        setSubtitle('북마크 기능을 이용하려면 로그인이 필요합니다');
        break;
      default:
        setSubtitle('판례모아의 모든 기능을 이용해보세요');
    }
  }, [from]);

  const handleSocialLogin = async (provider: 'google' | 'kakao') => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: provider === 'kakao' ? 'kakao' : 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      });
      
      if (error) {
        setError(error.message);
      }
    } catch (error) {
      console.error(`${provider} 로그인 에러:`, error);
      setError('소셜 로그인 중 오류가 발생했습니다.');
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
      } else {
        router.push('/');
        router.refresh();
      }
    } catch (error) {
      console.error('로그인 에러:', error);
      setError('로그인 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <header className="bg-gradient-to-r from-blue-900 to-blue-600 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-3xl font-bold hover:opacity-80 transition-opacity">
              판례모아
            </Link>
            <Link 
              href="/" 
              className="text-white font-medium px-4 py-2 border-2 border-white/30 rounded-3xl hover:bg-white/10 transition-all"
            >
              ← 홈으로
            </Link>
          </div>
        </div>
      </header>

      <section className="flex-1 flex items-center justify-center py-12">
        <div className="bg-white rounded-3xl shadow-2xl p-12 w-full max-w-md mx-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-blue-900 mb-2">로그인</h1>
            <p className="text-gray-600">{subtitle}</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <div className="mb-8">
            <h3 className="text-center text-gray-700 font-semibold mb-4">
              소셜 계정으로 간편 로그인
            </h3>
            <div className="space-y-3">
              <button
                onClick={() => handleSocialLogin('google')}
                className="w-full flex items-center justify-center gap-3 p-4 border-2 border-blue-500 text-blue-500 rounded-xl font-semibold hover:bg-blue-500 hover:text-white transition-all"
              >
                <span className="text-xl">🅖</span>
                <span>Google로 계속하기</span>
              </button>
              <button
                onClick={() => handleSocialLogin('kakao')}
                className="w-full flex items-center justify-center gap-3 p-4 bg-yellow-400 border-2 border-yellow-400 text-black rounded-xl font-semibold hover:bg-yellow-300 transition-all"
              >
                <span className="text-xl">💬</span>
                <span>카카오로 계속하기</span>
              </button>
              <button
                onClick={() => alert('네이버 로그인은 곧 제공될 예정입니다.')}
                className="w-full flex items-center justify-center gap-3 p-4 bg-green-500 border-2 border-green-500 text-white rounded-xl font-semibold hover:bg-green-400 transition-all"
              >
                <span className="text-xl">🅝</span>
                <span>네이버로 계속하기</span>
              </button>
            </div>
          </div>

          <div className="relative text-center my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative bg-white px-4">
              <span className="text-gray-500">또는</span>
            </div>
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-6">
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
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-900 text-white py-4 rounded-lg font-semibold hover:bg-blue-800 transition-all disabled:opacity-60"
            >
              {isLoading ? '로그인 중...' : '로그인'}
            </button>
          </form>

          <div className="text-center mt-8 pt-8 border-t border-gray-100">
            <Link 
              href={from ? `/signup?from=${from}` : '/signup'}
              className="text-blue-900 font-semibold hover:underline mr-4"
            >
              회원가입
            </Link>
            <Link 
              href="/find-password"
              className="text-gray-500 hover:text-blue-900 transition-colors"
            >
              비밀번호 찾기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}