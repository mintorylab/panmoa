interface AnalyticsProps {
  // 분석 데이터 타입 정의
}

export default function AnalyticsSection() {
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

      {/* 주요 통계 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-bold text-gray-900">12</div>
              <div className="text-sm text-gray-600">총 등록 사건 수</div>
              <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                <span>📁</span> 누적 등록 사건
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-xl">
              📁
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-bold text-gray-900">24,580</div>
              <div className="text-sm text-gray-600">총 조회수</div>
              <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
                <span>↗️</span> +12.5% (지난 주)
              </div>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white text-xl">
              👁️
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-bold text-gray-900">3</div>
              <div className="text-sm text-gray-600">인기 사건 수</div>
              <div className="text-xs text-orange-600 flex items-center gap-1 mt-1">
                <span>🔥</span> 상위 10% 진입
              </div>
            </div>
            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white text-xl">
              🔥
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-bold text-gray-900">+18.3%</div>
              <div className="text-sm text-gray-600">7일간 증가율</div>
              <div className="text-xs text-purple-600 flex items-center gap-1 mt-1">
                <span>📈</span> 지속적인 성장
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center text-white text-xl">
              📈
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
          <div className="p-0">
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
                    <td className="px-6 py-4">
                      <span className="text-lg">{item.badge}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                        {item.title}
                      </div>
                    </td>
                    <td className="px-6 py-4">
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

      {/* 프리미엄 분석 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 동일 분야 변호사 대비 성과 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 relative">
          <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            👑 프리미엄
          </div>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <span className="text-blue-600">👥</span>
            기업법무 분야 변호사 비교
          </h3>
          
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">평균 조회수 비교</span>
              <span className="text-xs text-purple-600 font-semibold">상위 15% 수준</span>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-900">김법무 (나)</span>
                <span className="text-sm font-semibold text-blue-600">2,048</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div className="w-4/5 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
              </div>
              
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-500">분야 평균</span>
                <span className="text-sm text-gray-500">1,652</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="w-3/5 h-2 bg-gray-400 rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg">
              <div className="text-2xl font-bold">#3</div>
              <div className="text-sm opacity-90">내 순위</div>
            </div>
            <div className="text-center p-4 bg-gray-100 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">+24%</div>
              <div className="text-sm text-gray-600">평균 대비</div>
            </div>
          </div>
        </div>

        {/* 태그 분석 차트 영역 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 relative">
          <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            👑 프리미엄
          </div>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <span className="text-orange-600">🏷️</span>
            주요 태그별 성과 분석
          </h3>
          
          <div className="h-40 bg-gray-50 rounded-lg mb-4 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-3xl mb-2">📊</div>
              <div className="text-sm">차트 영역</div>
              <div className="text-xs">(실제 구현 시 Chart.js 추가)</div>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { tag: '#부동산투자', percentage: 42, change: '+18%', color: 'bg-blue-500' },
              { tag: '#기업법무', percentage: 28, change: '+5%', color: 'bg-green-500' },
              { tag: '#무죄판결', percentage: 18, change: '-2%', color: 'bg-orange-500' },
              { tag: '#기타', percentage: 12, change: '0%', color: 'bg-purple-500' },
            ].map((item) => (
              <div key={item.tag} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 ${item.color} rounded-full`}></div>
                  <span className="text-sm text-gray-900">{item.tag}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-semibold text-gray-900">{item.percentage}%</span>
                  <div className={`text-xs ${item.change.startsWith('+') ? 'text-green-600' : item.change.startsWith('-') ? 'text-orange-600' : 'text-gray-500'}`}>
                    {item.change}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-orange-600">💡</span>
              <span className="text-sm font-semibold text-orange-800">태그 전략 추천</span>
            </div>
            <p className="text-xs text-orange-700">#부동산투자 태그가 높은 성과를 보입니다. 관련 사건 등록을 늘려보세요.</p>
          </div>
        </div>
      </div>
    </div>
  );
} 