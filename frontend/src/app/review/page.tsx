'use client';

import Link from 'next/link';
import { useState } from 'react';

// 실시간 인기 검색어
const trendingKeywords = [
  { keyword: '임대차분쟁', count: 2847, trend: 'up' },
  { keyword: '층간소음', count: 1932, trend: 'up' },
  { keyword: '부당해고', count: 1654, trend: 'stable' },
  { keyword: '전세사기', count: 1523, trend: 'up' },
  { keyword: '교통사고', count: 1398, trend: 'down' },
  { keyword: '직장괴롭힘', count: 1276, trend: 'up' },
  { keyword: '의료사고', count: 1147, trend: 'stable' },
  { keyword: '건설분쟁', count: 983, trend: 'up' }
];

// 많이 본 판례 TOP 10
const topCases = [
  {
    id: 1,
    title: 'CEO 5억 부동산 투자 무죄 판결',
    court: '대법원',
    caseNumber: '2023도1234',
    views: 12890,
    tags: ['횡령', '기업법무'],
    summary: '회사 자금으로 부동산 투자한 CEO에게 법원이 무죄를 선고한 중요 판례'
  },
  {
    id: 2,
    title: '의료진 과실 인정, 병원 배상 판결',
    court: '서울고법',
    caseNumber: '2023나12345',
    views: 8765,
    tags: ['의료사고', '배상책임'],
    summary: '수술 중 의료진 과실로 인한 환자 피해, 병원 측 배상 책임 인정'
  },
  {
    id: 3,
    title: '건설공사 하자 분쟁, 시공사 책임',
    court: '서울중앙지법',
    caseNumber: '2023가합56789',
    views: 6543,
    tags: ['건설분쟁', '하자보수'],
    summary: '아파트 하자로 인한 보수공사비 시공사 부담 판결'
  }
];

// 화제의 후기
const hotReviews = [
  {
    id: 1,
    title: '월세 보증금 셀프소송 완전 정복',
    author: '김승소님',
    likes: 892,
    comments: 156,
    type: '셀프소송',
    summary: '변호사 없이도 이길 수 있었던 생생한 경험담',
    timeAgo: '2시간 전'
  },
  {
    id: 2,
    title: '층간소음 2년 분쟁, 드디어 위자료 300만원',
    author: '박평화님',
    likes: 623,
    comments: 89,
    type: '변호사 도움',
    summary: '끝까지 포기하지 않고 승소한 경험담',
    timeAgo: '5시간 전'
  },
  {
    id: 3,
    title: '직장 괴롭힘, 내용증명으로 3일만에 해결',
    author: '이해결님',
    likes: 445,
    comments: 67,
    type: '소송 전 대응',
    summary: '소송 없이도 깔끔하게 해결된 케이스',
    timeAgo: '8시간 전'
  }
];

// 이번 주 베스트
const weeklyBest = [
  {
    id: 1,
    title: '부당해고 복직 성공, 밀린 임금까지!',
    type: 'review',
    metric: '좋아요 456개',
    category: '부당해고',
    winRate: '승소'
  },
  {
    id: 2,
    title: '임대차보호법 위반 손해배상 사건',
    type: 'case',
    metric: '조회수 3.2만',
    category: '임대차분쟁',
    winRate: '임차인 승소'
  },
  {
    id: 3,
    title: '택시 교통사고, 보험회사와 소송 승리',
    type: 'review',
    metric: '댓글 89개',
    category: '교통사고',
    winRate: '합의 성공'
  }
];

// 시즌 이슈
const seasonalIssues = [
  {
    id: 1,
    title: '🏠 전세사기 대응 가이드',
    subtitle: '보증금 보호부터 법적 대응까지',
    icon: '🏠',
    color: 'from-red-500 to-pink-500',
    cases: 23
  },
  {
    id: 2,
    title: '🔊 층간소음 완전 정복',
    subtitle: '증거수집부터 위자료까지',
    icon: '🔊',
    color: 'from-blue-500 to-indigo-500',
    cases: 45
  },
  {
    id: 3,
    title: '💼 직장 내 괴롭힘 대처법',
    subtitle: '내용증명부터 소송까지',
    icon: '💼',
    color: 'from-purple-500 to-violet-500',
    cases: 34
  },
  {
    id: 4,
    title: '🚗 교통사고 보험 분쟁',
    subtitle: '보험사 상대 협상 노하우',
    icon: '🚗',
    color: 'from-green-500 to-emerald-500',
    cases: 67
  }
];

export default function TrendingPage() {
  const [activeTab, setActiveTab] = useState<'hot' | 'weekly' | 'recommended'>('hot');

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '📈';
      case 'down': return '📉';
      default: return '➖';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-red-600';
      case 'down': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-600 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-3xl font-bold hover:opacity-80 transition-opacity">
              판례모아
            </Link>
            <nav>
              <ul className="flex gap-8 text-white">
                <li><Link href="/search" className="hover:opacity-80 transition-opacity">검색</Link></li>
                <li><Link href="/review" className="opacity-80 font-semibold">트렌딩</Link></li>
                <li><Link href="/review/write" className="hover:opacity-80 transition-opacity">후기 쓰기</Link></li>
                <li><Link href="/about" className="hover:opacity-80 transition-opacity">서비스 소개</Link></li>
                <li><Link href="/login" className="hover:opacity-80 transition-opacity">로그인</Link></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <section className="bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/5 to-pink-400/5"></div>
        <div className="absolute top-10 left-10 w-72 h-72 bg-orange-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-5 text-center relative z-10">
          <div className="inline-block mb-6 px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-semibold text-sm animate-pulse">
            🔥 실시간 업데이트
          </div>
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 mb-4">
            트렌딩
          </h1>
          <p className="text-2xl text-gray-700 mb-8 leading-relaxed font-semibold">
            지금 가장 <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-pink-600">핫한 법률 이슈</span>를 확인하세요
          </p>
          <div className="bg-white/70 backdrop-blur-sm border border-orange-100 rounded-2xl p-6 max-w-3xl mx-auto shadow-xl">
            <p className="text-lg text-gray-700 leading-relaxed">
              🔥 실시간 인기 검색어부터 화제의 판례까지, 지금 주목받는 법률 정보를 한눈에!
            </p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex justify-center">
            <div className="flex bg-gray-100 rounded-full p-1 my-4">
              <button
                onClick={() => setActiveTab('hot')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  activeTab === 'hot'
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                🔥 실시간 HOT
              </button>
              <button
                onClick={() => setActiveTab('weekly')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  activeTab === 'weekly'
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                ⭐ 이번 주 베스트
              </button>
              <button
                onClick={() => setActiveTab('recommended')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  activeTab === 'recommended'
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                💡 추천 콘텐츠
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-5">
          
          {/* 실시간 HOT */}
          {activeTab === 'hot' && (
            <div className="space-y-12">
              
              {/* 급상승 검색어 */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                  📈 급상승 검색어
                  <span className="text-sm bg-red-100 text-red-800 px-3 py-1 rounded-full font-medium">실시간</span>
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {trendingKeywords.map((item, index) => (
                    <Link
                      key={index}
                      href={`/search?q=${encodeURIComponent(item.keyword)}`}
                      className="bg-white rounded-xl p-4 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-200"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-2xl font-bold text-orange-500">#{index + 1}</span>
                        <span className={`text-lg ${getTrendColor(item.trend)}`}>
                          {getTrendIcon(item.trend)}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-1">{item.keyword}</h3>
                      <p className="text-sm text-gray-600">{item.count.toLocaleString()}건 검색</p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* 많이 본 판례 TOP 10 */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                  ⚖️ 많이 본 판례 TOP 10
                </h2>
                <div className="space-y-4">
                  {topCases.map((case_item, index) => (
                    <Link
                      key={case_item.id}
                      href={`/case/${case_item.id}`}
                      className="block bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-200"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-semibold text-gray-800 leading-tight">
                              {case_item.title}
                            </h3>
                            <span className="text-sm text-gray-500 ml-4">
                              👀 {case_item.views.toLocaleString()}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-3">{case_item.summary}</p>
                          <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-blue-600">
                              {case_item.court} {case_item.caseNumber}
                            </span>
                            <div className="flex gap-2">
                              {case_item.tags.map((tag, tagIndex) => (
                                <span
                                  key={tagIndex}
                                  className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* 화제의 후기 */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                  💬 화제의 후기
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {hotReviews.map((review) => (
                    <Link
                      key={review.id}
                      href={`/search?q=${encodeURIComponent(review.title)}`}
                      className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-orange-200"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="px-3 py-1 bg-orange-500 text-white rounded-full text-xs font-semibold">
                          {review.type}
                        </span>
                        <span className="text-xs text-gray-500">{review.timeAgo}</span>
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-2 leading-tight">
                        {review.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">{review.summary}</p>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-700 font-medium">{review.author}</span>
                        <div className="flex gap-3 text-gray-500">
                          <span>❤️ {review.likes}</span>
                          <span>💬 {review.comments}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 이번 주 베스트 */}
          {activeTab === 'weekly' && (
            <div className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">⭐ 이번 주 베스트</h2>
                <p className="text-gray-600 text-lg">가장 많은 관심을 받은 사건들을 확인해보세요</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {weeklyBest.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-200"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.type === 'review' 
                          ? 'bg-orange-100 text-orange-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {item.type === 'review' ? '후기' : '판례'}
                      </span>
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                        {item.winRate}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-3 leading-tight">
                      {item.title}
                    </h3>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-purple-600 font-medium">{item.category}</span>
                      <span className="text-sm text-gray-500">{item.metric}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 추천 콘텐츠 */}
          {activeTab === 'recommended' && (
            <div className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">💡 추천 콘텐츠</h2>
                <p className="text-gray-600 text-lg">지금 알아두면 도움되는 법률 정보</p>
              </div>

              {/* 시즌 이슈 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  🔥 시즌 이슈
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {seasonalIssues.map((issue) => (
                    <Link
                      key={issue.id}
                      href={`/search?q=${encodeURIComponent(issue.title.replace(/🏠|🔊|💼|🚗/g, '').trim())}`}
                      className={`relative bg-gradient-to-br ${issue.color} rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden`}
                    >
                      <div className="absolute top-4 right-4 text-4xl opacity-20">
                        {issue.icon}
                      </div>
                      <h4 className="text-xl font-bold mb-2">{issue.title}</h4>
                      <p className="text-white/90 mb-4">{issue.subtitle}</p>
                      <div className="flex justify-between items-center">
                        <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                          {issue.cases}건의 사례
                        </span>
                        <span className="text-2xl">→</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* 신규 사용자 추천 */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200">
                <h3 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                  👋 처음 오셨나요?
                </h3>
                <p className="text-blue-700 mb-6">
                  판례모아를 처음 이용하시는 분들을 위한 추천 가이드입니다
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Link
                    href="/about"
                    className="bg-white rounded-lg p-4 hover:shadow-md transition-all"
                  >
                    <h4 className="font-semibold text-blue-900 mb-2">📖 서비스 소개</h4>
                    <p className="text-sm text-gray-600">판례모아가 무엇인지 알아보세요</p>
                  </Link>
                  <Link
                    href="/search"
                    className="bg-white rounded-lg p-4 hover:shadow-md transition-all"
                  >
                    <h4 className="font-semibold text-blue-900 mb-2">🔍 검색 시작하기</h4>
                    <p className="text-sm text-gray-600">궁금한 법률 문제를 검색해보세요</p>
                  </Link>
                  <Link
                    href="/review/write"
                    className="bg-white rounded-lg p-4 hover:shadow-md transition-all"
                  >
                    <h4 className="font-semibold text-blue-900 mb-2">✍️ 후기 작성하기</h4>
                    <p className="text-sm text-gray-600">나의 경험을 다른 사람들과 공유하세요</p>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-800 via-blue-900 to-indigo-900 text-white py-16 relative overflow-hidden mt-16">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/30 to-indigo-900/30"></div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-400/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-5 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center text-2xl">
                  ⚖️
                </div>
                <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">판례모아</h3>
              </div>
              <p className="text-blue-100 text-lg leading-relaxed mb-6">
                일반인을 위한 판례 기반 법률 정보 플랫폼<br />
                신혼집에서 시작된 작은 아이디어가 만든 서비스입니다.
              </p>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
                <p className="text-blue-200 text-sm">
                  📧 <span className="font-semibold">contact@casemoa.co.kr</span>
                </p>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-white">빠른 링크</h3>
              <div className="space-y-3">
                <Link href="/" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">🏠 홈</Link>
                <Link href="/search" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">🔍 사건 검색</Link>
                <Link href="/review" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">🔥 트렌딩</Link>
                <Link href="/review/write" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">✍️ 후기 쓰기</Link>
              </div>
            </div>
            
            {/* Support */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-white">도움말</h3>
              <div className="space-y-3">
                <Link href="/about" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">📖 서비스 소개</Link>
                <a href="mailto:contact@casemoa.co.kr" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">💬 문의하기</a>
                <Link href="#" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">📋 이용약관</Link>
                <Link href="#" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">🔒 개인정보처리방침</Link>
              </div>
            </div>
          </div>
          
          {/* Bottom Section */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <p className="text-blue-200 text-sm">
                  &copy; 2024 판례모아. All rights reserved.
                </p>
                <p className="text-blue-300 text-xs mt-1">
                  Made with ❤️ for everyone who needs legal guidance
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
                  <span className="text-blue-200 text-sm font-medium">🌟 Better Legal Access</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

