'use client';

import Link from 'next/link';
import { useState } from 'react';
import SearchForm from '@/components/search/SearchForm';
import UserNav from '@/components/auth/UserNav';

export default function Home() {
  const [searchType, setSearchType] = useState('general');
  const [searchQuery, setSearchQuery] = useState('');

  // 더미 데이터 - 최신 후기
  const latestReviews = [
    {
      id: 1,
      title: "월세 보증금 반환 셀프소송, 3개월 만에 승소!",
      preview: "집주인이 보증금을 안 돌려줘서 셀프소송을 했어요. 생각보다 어렵지 않았고 3개월 만에 완전히 해결됐습니다.",
      type: "self",
      hasJudgment: true,
      likes: 156,
      createdAt: "2시간 전",
      tags: ["셀프소송", "임대차분쟁", "판결문 있음"]
    },
    {
      id: 2,
      title: "층간소음 위자료 100만원 승소 후기",
      preview: "윗집 층간소음 때문에 스트레스가 심했는데, 변호사님 도움으로 위자료까지 받게 되었어요.",
      type: "lawyer",
      hasJudgment: true,
      likes: 89,
      createdAt: "5시간 전",
      tags: ["변호사 도움", "층간소음", "판결문 있음"]
    },
    {
      id: 3,
      title: "부당해고 복직 성공, 밀린 임금까지!",
      preview: "갑작스럽게 해고를 당했지만 노동청과 변호사를 통해 복직하고 밀린 임금까지 받았습니다.",
      type: "lawyer",
      hasJudgment: false,
      likes: 203,
      createdAt: "8시간 전",
      tags: ["변호사 도움", "부당해고", "판결문 없음"]
    },
    {
      id: 4,
      title: "전세보증금 반환 지연, 내용증명 후 즉시 해결",
      preview: "집주인이 보증금 반환을 계속 미루길래 내용증명을 보냈더니 3일 만에 전액 받았어요.",
      type: "pre-litigation",
      hasJudgment: false,
      likes: 45,
      createdAt: "12시간 전",
      tags: ["소송 전 대응", "전세분쟁", "판결문 없음"]
    },
    {
      id: 5,
      title: "직장 내 성희롱, 변호사 도움으로 합의",
      preview: "상사의 성희롱으로 고통받다가 변호사님과 상담 후 회사와 합의했습니다. 혼자 참지 마세요.",
      type: "lawyer",
      hasJudgment: false,
      likes: 134,
      createdAt: "1일 전",
      tags: ["변호사 도움", "직장괴롭힘", "판결문 없음"]
    },
    {
      id: 6,
      title: "택시 교통사고, 보험회사와 소송 중",
      preview: "택시에서 다쳤는데 보험회사가 터무니없는 합의금을 제시해서 소송 중입니다. 진행 과정 공유할게요.",
      type: "lawyer",
      hasJudgment: false,
      likes: 78,
      createdAt: "1일 전",
      tags: ["변호사 도움", "교통사고", "판결문 없음"]
    }
  ];

  // 더미 데이터 - 인기 사건/후기
  const popularCases = [
    {
      id: 1,
      type: 'review',
      title: '월세 보증금 셀프소송 완전 정복',
      summary: '임대인이 보증금을 돌려주지 않을 때 셀프소송으로 해결하는 방법을 단계별로 설명합니다.',
      tags: ['임대차분쟁', '셀프소송'],
      views: 15420,
      likes: 892
    },
    {
      id: 2,
      type: 'case',
      title: 'CEO 5억 부동산 투자 무죄 판결',
      summary: '대법원 2023도1234 횡령 사건 - 회사 자금으로 부동산 투자한 CEO에게 법원이 무죄를 선고',
      tags: ['횡령', '기업법무'],
      views: 12890,
      likes: 456
    },
    {
      id: 3,
      type: 'review',
      title: '층간소음 위자료 승소, 정신적 피해 인정',
      summary: '6개월간의 층간소음으로 우울증까지 생겼지만 끝까지 포기하지 않고 승소한 경험담',
      tags: ['층간소음', '위자료'],
      views: 9876,
      likes: 234
    },
    {
      id: 4,
      type: 'case',
      title: '의료진 과실 인정, 병원 배상 판결',
      summary: '서울고법 2023나12345 의료분쟁 - 수술 중 의료진 과실로 인한 환자 피해, 병원 측 배상 책임',
      tags: ['의료사고', '배상책임'],
      views: 8765,
      likes: 345
    },
    {
      id: 5,
      type: 'review',
      title: '부당해고 복직 성공기, 포기하지 마세요',
      summary: '정당한 이유 없이 해고당했지만 노동청 진정과 소송을 통해 복직에 성공한 과정',
      tags: ['부당해고', '노동법'],
      views: 7654,
      likes: 198
    },
    {
      id: 6,
      type: 'case',
      title: '건설공사 하자 분쟁, 시공사 책임 인정',
      summary: '서울중앙지법 2023가합56789 건설분쟁 - 아파트 하자로 인한 보수공사비 시공사 부담',
      tags: ['건설분쟁', '하자보수'],
      views: 6543,
      likes: 287
    }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // 검색 페이지로 이동 (나중에 구현)
      console.log('검색:', searchQuery, '타입:', searchType);
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'self': return '셀프소송';
      case 'lawyer': return '변호사 도움';
      case 'pre-litigation': return '소송 전 대응';
      default: return type;
    }
  };

  const getTypeClass = (type: string) => {
    switch (type) {
      case 'self': return 'bg-green-50 text-green-700';
      case 'lawyer': return 'bg-yellow-50 text-yellow-700';
      case 'pre-litigation': return 'bg-blue-50 text-blue-700';
      default: return 'bg-gray-50 text-gray-700';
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
            <nav className="flex items-center gap-8">
              <ul className="hidden md:flex gap-8 text-white">
                <li><Link href="/search" className="hover:opacity-80 transition-opacity">검색</Link></li>
                <li><Link href="/review" className="hover:opacity-80 transition-opacity">트렌딩</Link></li>
                <li><Link href="/review/write" className="hover:opacity-80 transition-opacity">후기 쓰기</Link></li>
                <li><Link href="/about" className="hover:opacity-80 transition-opacity">서비스 소개</Link></li>
              </ul>
              <UserNav />
            </nav>
          </div>
        </div>
      </header>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-100 py-12 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="text-3xl font-semibold text-blue-900 mb-2">나도 소송해봤어요 💪</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            실제 경험담부터 전문 판례까지, 법률 문제를 함께 해결해보세요
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link 
              href="/review" 
              className="bg-blue-900 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-800 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2"
            >
              🔥 지금 뜨는 사건 보기
            </Link>
            <Link 
              href="/review/write" 
              className="bg-white text-blue-900 px-8 py-4 rounded-full text-lg font-semibold border-2 border-blue-900 hover:bg-blue-900 hover:text-white transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2"
            >
              ✍️ 내 후기 쓰기
            </Link>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="bg-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-5">
          <h1 className="text-5xl font-bold text-blue-900 mb-4">
            법률 문제, 혼자 고민하지 마세요
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            실제 소송 경험담과 전문 판례를 통해 현명한 해결책을 찾아보세요
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-white py-12 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-5">
          <SearchForm />
          
          <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-6 mt-8 text-center">
            <p className="text-orange-700 font-medium">
              💡 검색 전에 실제 경험담을 먼저 확인해보시는 것을 추천드려요!
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-semibold text-blue-900 mb-2">🔥 실시간 재판 후기</h2>
            <p className="text-gray-600">방금 전 올라온 생생한 경험담을 확인해보세요</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {latestReviews.map((review) => (
              <Link
                key={review.id}
                href={`/review/${review.id}`}
                className="block bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-blue-100"
              >
                <h3 className="text-xl font-semibold text-blue-900 mb-4 leading-tight">
                  {review.title}
                </h3>
                <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                  {review.preview}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {review.tags.map((tag, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        tag.includes('셀프') ? 'bg-green-100 text-green-800' :
                        tag.includes('변호사') ? 'bg-yellow-100 text-yellow-800' :
                        tag.includes('소송 전') ? 'bg-blue-100 text-blue-800' :
                        tag.includes('판결문 있음') ? 'bg-purple-100 text-purple-800' :
                        'bg-red-100 text-red-800'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center text-sm text-gray-500 border-t border-gray-100 pt-4">
                  <span>❤️ {review.likes}</span>
                  <span>{review.createdAt}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/review"
              className="inline-flex items-center gap-2 bg-white text-blue-900 px-8 py-4 border-2 border-blue-900 rounded-full font-semibold hover:bg-blue-900 hover:text-white transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              📚 더 많은 후기 보기
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-semibold text-blue-900 mb-2">💡 많이 본 사건</h2>
            <p className="text-gray-600">실제 사례와 판례를 함께 확인해보세요</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularCases.map((item) => (
              <Link
                key={item.id}
                href={item.type === 'case' ? `/case/${item.id}` : `/review/${item.id}`}
                className={`block rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-blue-100 relative ${
                  item.type === 'review' 
                    ? 'bg-gradient-to-br from-orange-50 to-yellow-50 border-l-4 border-l-orange-400'
                    : 'bg-gradient-to-br from-blue-50 to-cyan-50 border-l-4 border-l-blue-400'
                }`}
              >
                <span
                  className={`absolute top-4 right-4 px-3 py-1 rounded-xl text-xs font-semibold ${
                    item.type === 'review' 
                      ? 'bg-orange-400 text-white' 
                      : 'bg-blue-400 text-white'
                  }`}
                >
                  {item.type === 'review' ? '후기' : '판례'}
                </span>

                <h3 className="text-xl font-semibold text-blue-900 mb-4 leading-tight pr-16">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                  {item.summary}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center text-sm text-gray-500 border-t border-gray-200 pt-4">
                  <span>👀 {item.views.toLocaleString()}</span>
                  <span>❤️ {item.likes}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-800 via-blue-900 to-indigo-900 text-white py-16 relative overflow-hidden">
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
                <Link href="/review" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">📝 재판 후기</Link>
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
