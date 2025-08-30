'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function LawyerDashboard() {
  const [activeSection, setActiveSection] = useState('dashboard');
  
  const sidebarItems = [
    { id: 'dashboard', label: '대시보드', icon: '📊' },
    { id: 'cases', label: '내 사건 관리', icon: '📁' },
    { id: 'analytics', label: '분석 리포트', icon: '📈' },
    { id: 'profile', label: '프로필 관리', icon: '👤' },
    { id: 'membership', label: '회원 상태', icon: '👑' },
    { id: 'settings', label: '설정', icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-50 shadow-sm">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            ⚖️ 판례모아
          </Link>
          
          <nav className="flex items-center gap-8">
            <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">홈</Link>
            <Link href="/lawyer-dashboard" className="text-blue-600 font-medium">대시보드</Link>
            <Link href="/case-register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
              <span>+</span>
              사건 등록
            </Link>
            <Link href="#profile" className="text-gray-600 hover:text-blue-600 font-medium">프로필</Link>
          </nav>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
              김
            </div>
            <div>
              <div className="text-sm font-semibold">김법무 변호사</div>
              <div className="text-xs text-gray-500">프리미엄 회원</div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-gray-200 min-h-screen p-0">
          <div className="pt-8">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-4 px-8 py-4 text-left hover:bg-gray-50 transition-colors border-r-4 ${
                  activeSection === item.id
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-transparent text-gray-600'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {activeSection === 'dashboard' && <DashboardSection />}
          {activeSection === 'cases' && <CasesSection />}
          {activeSection === 'analytics' && <AnalyticsSection />}
          {activeSection === 'profile' && <ProfileSection />}
          {activeSection === 'membership' && <MembershipSection />}
          {activeSection === 'settings' && <SettingsSection />}
        </main>
      </div>
    </div>
  );
}

// Dashboard Section Component
function DashboardSection() {
  return (
    <div className="space-y-8">
      {/* Premium Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-8 -translate-x-8"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                <span className="text-yellow-400">👑</span>
                프리미엄 회원 전용 기능을 활용하세요
              </h2>
              <p className="text-blue-100 mb-6">마케팅 효과를 극대화하는 고급 분석 도구</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">📄</span>
                  <span className="text-sm">PDF 리포트 다운로드</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">📊</span>
                  <span className="text-sm">상세 유입경로 분석</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-sm">프로필 상단 노출</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">🎯</span>
                  <span className="text-sm">경쟁사 대비 분석</span>
                </div>
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-3xl font-bold mb-2">월 29,000원</div>
              <div className="text-sm text-blue-100 mb-4">변호사 마케팅 올인원</div>
              <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                <span className="mr-2">🚀</span>
                업그레이드
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="등록된 사건"
          value="12"
          change="+3 (이번 달)"
          changeType="positive"
          icon="📁"
          iconColor="bg-blue-500"
        />
        <StatCard
          title="총 조회수"
          value="24,580"
          change="+12.5% (지난 주)"
          changeType="positive"
          icon="👁️"
          iconColor="bg-green-500"
        />
        <StatCard
          title="인기 사건"
          value="3"
          change="트렌딩 중"
          changeType="positive"
          icon="🔥"
          iconColor="bg-orange-500"
        />
        <StatCard
          title="프로필 조회수"
          value="1,247"
          change="+8.3% (이번 달)"
          changeType="positive"
          icon="👤"
          iconColor="bg-purple-500"
        />
      </div>

      {/* Recent Cases Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold">최근 등록한 사건</h3>
          <Link href="/case-register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            + 새 사건 등록
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">사건명</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">등록일</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">상태</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">조회수</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">트렌딩</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">작업</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <Link href="/case/1" className="text-blue-600 hover:text-blue-800 font-medium">
                    CEO 5억 부동산 투자 무죄 판결
                  </Link>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2023.12.15</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                    게시됨
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">1,247</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                    인기
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    ✏️ 수정
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <Link href="/case/2" className="text-blue-600 hover:text-blue-800 font-medium">
                    스타트업 대표 배임 사건
                  </Link>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2023.12.10</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                    게시됨
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">892</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">-</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    ✏️ 수정
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <Link href="/case/3" className="text-blue-600 hover:text-blue-800 font-medium">
                    공기업 임원 특혜 계약 사건
                  </Link>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2023.12.08</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                    작성중
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">-</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">-</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    ✏️ 완성하기
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Stat Card Component
interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  icon: string;
  iconColor: string;
}

function StatCard({ title, value, change, changeType, icon, iconColor }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
          <div className="text-sm text-gray-600 mb-2">{title}</div>
          <div className={`text-xs font-medium flex items-center gap-1 ${
            changeType === 'positive' ? 'text-green-600' : 'text-red-600'
          }`}>
            <span>{changeType === 'positive' ? '↗️' : '↘️'}</span>
            {change}
          </div>
        </div>
        <div className={`w-12 h-12 ${iconColor} rounded-xl flex items-center justify-center text-white text-xl`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

// Other section components (simplified for now)
function CasesSection() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <h2 className="text-2xl font-bold mb-6">내 사건 관리</h2>
      <p className="text-gray-600">사건 관리 기능이 곧 추가될 예정입니다.</p>
    </div>
  );
}

function AnalyticsSection() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">📊 분석 리포트</h2>
        <div className="flex gap-3">
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors relative">
            📥 PDF 리포트 다운로드
            <span className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full">
              👑 PRO
            </span>
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            📤 공유하기
          </button>
        </div>
      </div>

      {/* 리포트 활용 방법 설명 */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white text-2xl flex-shrink-0">
            💡
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-blue-900 mb-3">💡 이 리포트를 마케팅에 어떻게 활용하나요?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-600 text-xl">📄</span>
                  <span className="font-semibold">PDF 리포트 활용</span>
                </div>
                <p className="text-sm text-gray-600">홈페이지, 블로그, SNS에 성과 자료로 게시하여 전문성을 어필하세요.</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-green-600 text-xl">📈</span>
                  <span className="font-semibold">성과 지표 어필</span>
                </div>
                <p className="text-sm text-gray-600">높은 조회수와 인기 사건 수치를 명함, 프로필에 포함하여 차별화된 경쟁력을 보여주세요.</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-purple-600 text-xl">🎯</span>
                  <span className="font-semibold">전략 수립</span>
                </div>
                <p className="text-sm text-gray-600">태그별 성과와 경쟁사 분석을 바탕으로 향후 마케팅 전략을 최적화하세요.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 성과 하이라이트 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span className="text-blue-600">👔</span>
          나의 성과 하이라이트
        </h3>
        <p className="text-gray-600 mb-6">변호사님의 핵심 성과 지표를 한눈에 확인하세요</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-blue-200/50 rounded-full -translate-y-4 translate-x-4"></div>
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-xl">
                📊
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-900">2,048</div>
                <div className="text-sm font-semibold text-blue-800">사건별 평균 조회수</div>
                <div className="text-xs text-blue-600">업계 평균 대비 +23%</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-orange-200/50 rounded-full -translate-y-4 translate-x-4"></div>
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white text-xl">
                🔥
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-900">3</div>
                <div className="text-sm font-semibold text-orange-800">인기 사건 보유 수</div>
                <div className="text-xs text-orange-600">상위 10% 진입</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-green-200/50 rounded-full -translate-y-4 translate-x-4"></div>
            <div className="relative z-10 flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white text-xl">
                👑
              </div>
              <div>
                <div className="text-2xl font-bold text-green-900">12,580</div>
                <div className="text-sm font-semibold text-green-800">최다 조회 사건</div>
                <div className="text-xs text-green-600">CEO 부동산 투자 사건</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 인기 사건 랭킹 및 태그 분석 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 인기 사건 랭킹 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h3 className="font-semibold">🏆 인기 사건 랭킹 TOP 5</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">순위</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">사건명</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">조회수</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { rank: 1, title: 'CEO 5억 부동산 투자 무죄 판결', views: '12,580', badge: '🥇' },
                  { rank: 2, title: '스타트업 대표 배임 사건', views: '8,920', badge: '🥈' },
                  { rank: 3, title: '공기업 임원 특혜 계약', views: '7,345', badge: '🥉' },
                  { rank: 4, title: '은행원 고객 예금 유용', views: '5,892', badge: '4' },
                  { rank: 5, title: '의료진 업무상 과실', views: '4,567', badge: '5' },
                ].map((item) => (
                  <tr key={item.rank} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-lg">{item.badge}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                        {item.title}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-green-600">{item.views}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 주요 태그별 조회수 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold mb-4">🏷️ 주요 태그별 조회수</h3>
          <div className="space-y-4">
            {[
              { tag: '횡령죄', cases: 3, views: '18,920', percentage: 95, change: '+18%' },
              { tag: 'CEO소송', cases: 2, views: '15,200', percentage: 80, change: '+12%' },
              { tag: '기업법무', cases: 4, views: '12,850', percentage: 68, change: '+8%' },
              { tag: '무죄판결', cases: 2, views: '11,400', percentage: 60, change: '+5%' },
              { tag: '형사법', cases: 6, views: '9,780', percentage: 52, change: '+2%' },
            ].map((item) => (
              <div key={item.tag} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-gray-900">{item.tag}</div>
                    <div className="text-xs text-gray-500">사건 {item.cases}개 • 조회수 {item.views}</div>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileSection() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <h2 className="text-2xl font-bold mb-6">👤 프로필 관리</h2>
      <p className="text-gray-600">프로필 관리 기능이 곧 추가될 예정입니다.</p>
    </div>
  );
}

function MembershipSection() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <h2 className="text-2xl font-bold mb-6">👑 회원 상태</h2>
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white mb-6">
        <div className="flex items-center gap-4">
          <span className="text-3xl">👑</span>
          <div>
            <h3 className="text-xl font-bold">프리미엄 회원</h3>
            <p className="opacity-90">2024년 12월 31일까지</p>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center py-3 border-b border-gray-200">
          <div>
            <div className="font-semibold">프리미엄 연간 구독</div>
            <div className="text-sm text-gray-500">2024.01.01 - 2024.12.31</div>
          </div>
          <div className="text-right">
            <div className="font-semibold text-green-600">₩480,000</div>
            <div className="text-sm text-gray-500">결제 완료</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsSection() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <h2 className="text-2xl font-bold mb-6">⚙️ 설정</h2>
      <p className="text-gray-600">설정 기능이 곧 추가될 예정입니다.</p>
    </div>
  );
} 